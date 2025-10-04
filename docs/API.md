# 🔌 API Documentation

## Overview

This document outlines the API endpoints, data structures, and integration patterns used in the Gods of Gaming NFT Marketplace.

## 🌐 Web3 API Integration

### **Thirdweb SDK Integration**

The application uses Thirdweb's React SDK for Web3 functionality:

```typescript
// Contract Configuration
const contractConfig = {
  address: NFT_COLLECTION_ADDRESS,
  abi: ERC1155_ABI,
  chainId: BSC_CHAIN_ID,
};

// Hook Usage
const { contract } = useContract(contractConfig);
const { data: nfts } = useNFTs(contract);
```

### **Smart Contract Addresses**

```typescript
// BSC Mainnet Addresses
export const NFT_COLLECTION_ADDRESS = "0xB8a33200A4a09d8c5F5313D6a19A9609B916479e";
export const MARKETPLACE_ADDRESS = "0x52732051c8da1237d22Ac92EADCF44D47Ee795A6";
export const NETWORK = Binance;
```

## 📊 Data Models

### **NFT Data Structure**

```typescript
interface NFT {
  metadata: {
    id: string;
    name: string;
    description: string;
    image: string;
    attributes: Attribute[];
  };
  owner: string;
  supply: string;
  type: "ERC1155";
}

interface Attribute {
  trait_type: string;
  value: string | number;
  display_type?: string;
}
```

### **Marketplace Listing**

```typescript
interface DirectListing {
  id: string;
  assetContractAddress: string;
  tokenId: string;
  pricePerToken: string;
  currencyValuePerToken: {
    displayValue: string;
    symbol: string;
    decimals: number;
  };
  startTimeInSeconds: number;
  endTimeInSeconds: number;
  sellerAddress: string;
  asset: NFT;
}

interface AuctionListing {
  id: string;
  assetContractAddress: string;
  tokenId: string;
  buyoutBidAmount: string;
  minimumBidAmount: string;
  buyoutCurrencyValue: {
    displayValue: string;
    symbol: string;
    decimals: number;
  };
  minimumBidCurrencyValue: {
    displayValue: string;
    symbol: string;
    decimals: number;
  };
  startTimeInSeconds: number;
  endTimeInSeconds: number;
  sellerAddress: string;
  asset: NFT;
}
```

## 🔗 API Endpoints

### **NFT Collection Endpoints**

#### **Get All NFTs**
```typescript
// Hook: useNFTs
const { data: nfts, isLoading, error } = useNFTs(contract, {
  count: 1000,
  start: 0,
});

// Response
{
  nfts: NFT[];
  isLoading: boolean;
  error: Error | null;
}
```

#### **Get Single NFT**
```typescript
// Hook: useNFT
const { data: nft, isLoading, error } = useNFT(contract, tokenId);

// Response
{
  nft: NFT | null;
  isLoading: boolean;
  error: Error | null;
}
```

#### **Get Owned NFTs**
```typescript
// Hook: useOwnedNFTs
const { data: ownedNfts, isLoading, error } = useOwnedNFTs(
  contract, 
  userAddress
);

// Response
{
  ownedNfts: NFT[];
  isLoading: boolean;
  error: Error | null;
}
```

### **Marketplace Endpoints**

#### **Get Direct Listings**
```typescript
// Hook: useValidDirectListings
const { data: listings, isLoading, error } = useValidDirectListings(
  marketplace,
  {
    tokenContract: NFT_COLLECTION_ADDRESS,
    tokenId: "123",
  }
);

// Response
{
  listings: DirectListing[];
  isLoading: boolean;
  error: Error | null;
}
```

#### **Get Auction Listings**
```typescript
// Hook: useValidEnglishAuctions
const { data: auctions, isLoading, error } = useValidEnglishAuctions(
  marketplace,
  {
    tokenContract: NFT_COLLECTION_ADDRESS,
    tokenId: "123",
  }
);

// Response
{
  auctions: AuctionListing[];
  isLoading: boolean;
  error: Error | null;
}
```

### **Transaction Endpoints**

#### **Create Direct Listing**
```typescript
// Hook: useCreateDirectListing
const { mutateAsync: createListing } = useCreateDirectListing(marketplace);

// Usage
const result = await createListing({
  assetContractAddress: NFT_COLLECTION_ADDRESS,
  tokenId: "123",
  pricePerToken: "1.5",
  startTimestamp: new Date(),
  endTimestamp: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
});

// Response
{
  receipt: TransactionReceipt;
  listingId: string;
}
```

#### **Create Auction Listing**
```typescript
// Hook: useCreateAuctionListing
const { mutateAsync: createAuction } = useCreateAuctionListing(marketplace);

// Usage
const result = await createAuction({
  assetContractAddress: NFT_COLLECTION_ADDRESS,
  tokenId: "123",
  buyoutBidAmount: "5.0",
  minimumBidAmount: "1.0",
  startTimestamp: new Date(),
  endTimestamp: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
});

// Response
{
  receipt: TransactionReceipt;
  auctionId: string;
}
```

#### **Buy from Listing**
```typescript
// Direct contract call
const result = await marketplace.directListings.buyFromListing(
  listingId,
  quantity
);

// Response
{
  receipt: TransactionReceipt;
  transactionHash: string;
}
```

#### **Place Bid**
```typescript
// Direct contract call
const result = await marketplace.englishAuctions.makeBid(
  auctionId,
  bidAmount
);

// Response
{
  receipt: TransactionReceipt;
  transactionHash: string;
}
```

## 🔐 Authentication & Authorization

### **Wallet Connection**

```typescript
// Hook: useAddress
const address = useAddress();

// Hook: useConnect
const { connect, connectors } = useConnect();

// Usage
const handleConnect = () => {
  connect(connectors[0]);
};
```

### **Contract Approval**

```typescript
// Check approval status
const hasApproval = await nftCollection.call("isApprovedForAll", [
  userAddress,
  MARKETPLACE_ADDRESS,
]);

// Grant approval
if (!hasApproval) {
  await nftCollection.call("setApprovalForAll", [
    MARKETPLACE_ADDRESS,
    true,
  ]);
}
```

## 📈 Analytics & Events

### **Contract Events**

```typescript
// Hook: useContractEvents
const { data: events, isLoading, error } = useContractEvents(
  marketplace,
  "Transfer",
  {
    queryFilter: {
      order: "desc",
    },
  }
);

// Event Structure
interface TransferEvent {
  data: {
    from: string;
    to: string;
    tokenId: string;
    value: string;
  };
  transaction: {
    transactionHash: string;
    blockNumber: number;
    timestamp: number;
  };
}
```

### **Transaction Monitoring**

```typescript
// Transaction status tracking
const [txStatus, setTxStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');

// Web3Button integration
<Web3Button
  contractAddress={MARKETPLACE_ADDRESS}
  action={async () => {
    setTxStatus('pending');
    try {
      const result = await buyListing();
      setTxStatus('success');
      return result;
    } catch (error) {
      setTxStatus('error');
      throw error;
    }
  }}
  onSuccess={() => {
    toast.success('Transaction successful!');
  }}
  onError={(error) => {
    toast.error(`Transaction failed: ${error.message}`);
  }}
>
  Buy Now
</Web3Button>
```

## 🛡️ Error Handling

### **Error Types**

```typescript
interface Web3Error extends Error {
  code: number;
  reason?: string;
  data?: any;
}

interface ValidationError extends Error {
  field: string;
  value: any;
}
```

### **Error Handling Strategy**

```typescript
// Global error boundary
<ErrorBoundary fallback={<ErrorFallback />}>
  <App />
</ErrorBoundary>

// Component-level error handling
const { data, error, isLoading } = useNFTs(contract);

if (error) {
  return <ErrorMessage error={error} />;
}

if (isLoading) {
  return <LoadingSpinner />;
}
```

## 🔄 State Management

### **React Query Integration**

```typescript
// Custom hook with caching
const useNFTData = (tokenId: string) => {
  return useQuery({
    queryKey: ['nft', tokenId],
    queryFn: () => contract.erc1155.get(tokenId),
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });
};
```

### **Local State Management**

```typescript
// Custom hooks for complex state
const usePagination = (items: any[], itemsPerPage: number) => {
  const [currentPage, setCurrentPage] = useState(1);
  
  const totalPages = Math.ceil(items.length / itemsPerPage);
  const currentItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return items.slice(startIndex, startIndex + itemsPerPage);
  }, [items, currentPage, itemsPerPage]);
  
  return {
    currentPage,
    totalPages,
    currentItems,
    setCurrentPage,
  };
};
```

## 📱 Mobile API Considerations

### **Responsive Data Loading**

```typescript
// Adaptive data loading based on screen size
const useResponsiveNFTs = () => {
  const [isMobile] = useMediaQuery('(max-width: 768px)');
  const itemsPerPage = isMobile ? 20 : 50;
  
  return useNFTs(contract, {
    count: itemsPerPage,
    start: 0,
  });
};
```

### **Touch-Optimized Interactions**

```typescript
// Touch-friendly transaction handling
const handleTouchTransaction = useCallback(async () => {
  // Pre-validate on touch devices
  if (isMobile) {
    const validation = await validateTransaction();
    if (!validation.isValid) {
      showMobileError(validation.error);
      return;
    }
  }
  
  // Proceed with transaction
  await executeTransaction();
}, [isMobile]);
```

## 🚀 Performance Optimization

### **Data Fetching Optimization**

```typescript
// Parallel data fetching
const useMarketplaceData = () => {
  const { data: directListings } = useValidDirectListings(marketplace);
  const { data: auctionListings } = useValidEnglishAuctions(marketplace);
  const { data: nfts } = useNFTs(contract);
  
  return {
    directListings,
    auctionListings,
    nfts,
    isLoading: !directListings || !auctionListings || !nfts,
  };
};
```

### **Caching Strategy**

```typescript
// Smart caching with invalidation
const useCachedNFT = (tokenId: string) => {
  return useQuery({
    queryKey: ['nft', tokenId],
    queryFn: () => contract.erc1155.get(tokenId),
    staleTime: 5 * 60 * 1000,
    cacheTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });
};
```

---

This API documentation provides a comprehensive overview of all data interactions, endpoints, and integration patterns used in the application.

