import React, { useEffect, useState, useMemo, useCallback } from "react";
import { useRouter } from "next/router";
import { ConnectWallet, useContract, useNFTs } from "@thirdweb-dev/react";
import Container from "../components/Container/Container";
import NFTGrid from "../components/NFT/NFTGrid";
import Pagination from "../components/Pagination/Pagination";
import SearchBar from "../components/Search/SearchBar";
import FilterPanel, { FilterOptions } from "../components/Filter/FilterPanel";
import AnalyticsDashboard from "../components/Analytics/AnalyticsDashboard";
import { useDebounce } from "../hooks/useDebounce";
import { useLocalStorage } from "../hooks/useLocalStorage";
import {
  NFT_COLLECTION_ADDRESS,
  MARKETPLACE_ADDRESS,
} from "../const/contractAddresses";
import {
  useValidDirectListings,
  useDirectListings,
} from "@thirdweb-dev/react";

// Import your CSS for the background video
import styles from '../styles/Home.module.css'; // Adjust the path as needed
import { motion } from "framer-motion"; // Import motion from framer-motion

export default function Buy() {
  const router = useRouter();
  const currentPage = parseInt(router.query.page as string) || 1;
  const { contract } = useContract(NFT_COLLECTION_ADDRESS);
  const { contract: marketplace } = useContract(
    MARKETPLACE_ADDRESS,
    "marketplace-v3"
  );
  const { data, isLoading, error } = useNFTs(contract, {
    count: 1000,
    start: 0,
  });

  // State management
  const [nftsPerPage] = useState(50);
  const [validNfts, setValidNfts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 1000],
    sortBy: 'newest',
    showOnlyListed: false,
    categories: [],
  });

  // Custom hooks
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const [favoriteNFTs, setFavoriteNFTs] = useLocalStorage<string[]>('favoriteNFTs', []);

  // Marketplace data
  const {
    data: validDirectListings,
    isLoading: isLoadingDirectValidListings,
    error: directValidListingsError,
  } = useValidDirectListings(marketplace);

  const {
    data: directListings,
    isLoading: isLoadingDirectListings,
    error: directListingsError,
  } = useDirectListings(marketplace);

  // Filter and search logic
  const filteredAndSearchedNfts = useMemo(() => {
    if (!validNfts) return [];

    let filtered = validNfts;

    // Search filter
    if (debouncedSearchQuery) {
      filtered = filtered.filter(nft =>
        nft.metadata.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
        nft.metadata.description.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
      );
    }

    // Category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter(nft =>
        filters.categories.some(category =>
          nft.metadata.attributes?.some(attr =>
            attr.trait_type.toLowerCase().includes(category.toLowerCase())
          )
        )
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-low':
          return 0; // Would need price data
        case 'price-high':
          return 0; // Would need price data
        case 'oldest':
          return parseInt(a.metadata.id) - parseInt(b.metadata.id);
        case 'newest':
        default:
          return parseInt(b.metadata.id) - parseInt(a.metadata.id);
      }
    });

    return filtered;
  }, [validNfts, debouncedSearchQuery, filters]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSearchedNfts.length / nftsPerPage);
  const indexOfLastNft = currentPage * nftsPerPage;
  const indexOfFirstNft = indexOfLastNft - nftsPerPage;
  const currentNfts = filteredAndSearchedNfts.slice(indexOfFirstNft, indexOfLastNft);

  // Event handlers
  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleFilterChange = useCallback((newFilters: FilterOptions) => {
    setFilters(newFilters);
  }, []);

  const setCurrentPage = (page: number) => {
    router.push({
      pathname: "/buy",
      query: { page },
    });
  };

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  // Load valid NFTs
  useEffect(() => {
    if (data && validDirectListings) {
      const validNftIds = validDirectListings.map((listing) => listing.tokenId);
      const filteredNfts = data.filter((nft) =>
        validNftIds.includes(nft.metadata.id)
      );
      setValidNfts(filteredNfts);
    }
  }, [data, validDirectListings]);

  // Define the video source with the provided IPFS URL
  const videoSource = "https://video.wixstatic.com/video/1808ae_22da5ac7de5c4e48a3e5fcaf133a28a4/1080p/mp4/file.mp4";

  return (
    <motion.div // Wrap the entire component with motion.div
      initial={{ opacity: 0, y: 20 }} // Initial animation state
      animate={{ opacity: 1, y: 0 }} // Animation on component mount
      transition={{ duration: 1 }} // Animation duration
      className={styles.background}
    >
      <Container maxWidth="lg">
        <div className={styles.connectWalletButton}>
          <ConnectWallet />
        </div>
        <motion.h1 // Wrap the heading with motion.h1
          initial={{ opacity: 0, y: -20 }} // Initial animation state
          animate={{ opacity: 1, y: 0 }} // Animation on component mount
          transition={{ duration: 0.5, delay: 0.5 }} // Animation duration and delay
        >
          Buy Warrior NFTs
        </motion.h1>

        {/* Analytics Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <AnalyticsDashboard />
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <SearchBar onSearch={handleSearch} placeholder="Search NFTs by name or description..." />
          <FilterPanel onFilterChange={handleFilterChange} />
        </motion.div>

        {/* Results Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          style={{ marginBottom: '1rem' }}
        >
          <p style={{ color: '#ccc', fontSize: '0.9rem' }}>
            Showing {currentNfts.length} of {filteredAndSearchedNfts.length} NFTs
            {debouncedSearchQuery && ` for "${debouncedSearchQuery}"`}
          </p>
        </motion.div>
        {error ? (
          <p>Error: {(error as Error).message}</p>
        ) : (
          <NFTGrid
            data={currentNfts}
            isLoading={isLoading}
            emptyText={"Loading NFTs..."}
          />
        )}
        {/* Pagination Controls */}
        <motion.div // Wrap the pagination controls with motion.div
          initial={{ opacity: 0, x: -20 }} // Initial animation state
          animate={{ opacity: 1, x: 0 }} // Animation on component mount
          transition={{ duration: 0.5, delay: 0.9 }} // Animation duration and delay
        >
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            basePath="/buy"
          />
        </motion.div>
      </Container>
      {/* Video Background */}
      <video autoPlay muted loop playsInline className={styles.backgroundVideo}>
  <source src={videoSource} type="video/mp4" />
  Your browser does not support the video tag.
</video>
    </motion.div>
  );
}
