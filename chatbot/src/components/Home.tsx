import Header from './Header';
import AddDocument from './AddDocument';
import DocumentList from './DocumentList';

const Home = () => {
  return (
    <>
      <Header/>
      {/* Full-bleed container so content spans full viewport width */}
      <main style={{ width: "100%", boxSizing: "border-box", padding: "24px 16px", marginTop: "68px", minHeight: "100vh" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          {/* AddDocument in top right */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <AddDocument />
          </div>
          
          {/* DocumentList below */}
          <DocumentList />
        </div>
      </main>
    </>
  );
}

export default Home