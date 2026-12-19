import { useState } from 'react';
import { Outlet } from 'react-router';
import { Stack } from '@chakra-ui/react';
import { useColorMode } from './ui/color-mode';

import { useCurrentCollection } from '../hooks/useCurrentCollection';
import { PageLayout } from './layouts/PageLayout';
import MobileMenu from './MobileMenu';
import SearchBar from './SearchBar';

import LibraryTabs from './LibraryTabs';
import BookPanel from './BookPanel';
import CollectionHeader from './CollectionHeader';
import libraryImageDark from '../assets/libraryImageDark.jpg';
import libraryImageLight from '../assets/libraryImageLight.jpg';

const LibraryPage = () => {
  const [searchValue, setSearchValue] = useState('');
  const { colorMode } = useColorMode();
  const currentCollection = useCurrentCollection();

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value);
  };

  const handleClear = () => {
    setSearchValue('');
  };

  const handleSubmit = async () => {
    // En attende de l'API Back
    // try {
    // const response = await axios.get('/api/library', {
    //   params: { query: searchValue },
    // });
    // setSearchResults(response.data);
    // } catch (error) {
    //   console.error('Erreur lors de la recherche :', error);
    // }
  };

  return (
    <PageLayout imageSrc={colorMode === 'dark' ? libraryImageDark : libraryImageLight}>
      <Stack gap={6} pb={{ base: 20, md: 2 }}>
        <SearchBar
          searchValue={searchValue}
          onChange={handleSearchChange}
          onSubmit={handleSubmit}
          onClear={handleClear}
        />
        <BookPanel
          header={
            currentCollection ? (
              <CollectionHeader title={currentCollection.label} count={currentCollection.total} />
            ) : (
              <LibraryTabs />
            )
          }
        >
          <Outlet />
        </BookPanel>
      </Stack>
      <MobileMenu />
    </PageLayout>
  );
};

export default LibraryPage;
