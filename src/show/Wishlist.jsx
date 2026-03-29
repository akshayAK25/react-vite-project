import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Img_card from '../card/Img_card';

export default function Wishlist() {
  const [list, setList] = useState([]);
  const [viewMode, setViewMode] = useState('all');
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));

  useEffect(() => {
    if (currentUser) setList(currentUser.wishlist || []);
  }, []);

  const updateStorage = (newList) => {
    setList(newList);
    const users = JSON.parse(localStorage.getItem('users'));
    const userIdx = users.findIndex(u => u.email === currentUser.email);
    users[userIdx].wishlist = newList;
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(users[userIdx]));
  };

  const removeItem = (id) => {
    const newList = list.filter(item => item.id !== id);
    updateStorage(newList);
  };

  const toggleWatched = (id) => {
    const newList = list.map(item => 
      item.id === id ? { ...item, watched: !item.watched } : item
    );
    updateStorage(newList);
  };

  const filteredList = list.filter(item => {
    if (viewMode === 'watched') return item.watched;
    if (viewMode === 'unwatched') return !item.watched;
    return true;
  });

  return (
    <div className="container mt-5 pb-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-5 gap-3">
        <h2 className="text-white fw-bold m-0 border-start border-primary border-4 ps-3">My Library</h2>
        
        <div className="btn-group shadow">
          <button className={`btn btn-sm px-3 ${viewMode === 'all' ? 'btn-primary' : 'btn-dark text-secondary'}`} onClick={() => setViewMode('all')}>All</button>
          <button className={`btn btn-sm px-3 ${viewMode === 'unwatched' ? 'btn-primary' : 'btn-dark text-secondary'}`} onClick={() => setViewMode('unwatched')}>Watchlist</button>
          <button className={`btn btn-sm px-3 ${viewMode === 'watched' ? 'btn-primary' : 'btn-dark text-secondary'}`} onClick={() => setViewMode('watched')}>Watched</button>
        </div>
      </div>

      {/* FIX: Added g-4 for consistent spacing and used row-cols for better responsiveness */}
      <div className="row g-4 row-cols-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-6">
        {filteredList.length > 0 ? filteredList.map(item => (
          <div key={item.id} className="col">
            <div className="wishlist-card bg-dark border-secondary rounded overflow-hidden shadow-sm h-100 d-flex flex-column">
              <div className="position-relative">
                {item.watched && (
                  <div className="watched-overlay d-flex align-items-center justify-content-center">
                    <span className="badge bg-success shadow">✓ Watched</span>
                  </div>
                )}
                
                <Link to={item.type === 'movie' ? `/show/${item.id}` : `/show_series/${item.id}`} className="text-decoration-none">
                  <Img_card 
                    imglnk={`https://image.tmdb.org/t/p/w500${item.poster}`} 
                    title={item.title} 
                  />
                </Link>
              </div>

              <div className="mt-auto p-2 bg-black d-flex gap-1 border-top border-secondary">
                <button 
                  className={`btn btn-xs flex-grow-1 ${item.watched ? 'btn-success' : 'btn-outline-primary'}`} 
                  onClick={() => toggleWatched(item.id)}
                  style={{fontSize: '0.75rem'}}
                >
                  {item.watched ? 'Watched' : 'Watch?'}
                </button>
                <button 
                  className="btn btn-xs btn-outline-danger" 
                  onClick={() => removeItem(item.id)}
                  style={{fontSize: '0.75rem'}}
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        )) : (
          <div className="col-12 text-center py-5">
            <p className="text-secondary fs-5">No items found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
