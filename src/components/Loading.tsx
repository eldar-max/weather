

const Loading = () => {
  return (
    <div className="loading-container" style={{ 
      display: 'flex', justifyContent: 'center', alignItems: 'center', 
      height: '100vh', width: '100vw', background: '#f0f0f0' 
    }}>
      <p>Loading...</p>
    </div>
  );
};

export default Loading;