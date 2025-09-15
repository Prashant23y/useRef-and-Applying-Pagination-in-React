import { useEffect, useRef, useState } from "react";

function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const currentPage = useRef(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchCharacters = async () => {
      setLoading(true);
      try {
        const res = await fetch("https://rickandmortyapi.com/api/character/?page=1");
        const data1 = await res.json();
        const res2 = await fetch("https://rickandmortyapi.com/api/character/?page=2");
        const data2 = await res2.json();
        const allData = [...data1.results, ...data2.results];
        setCharacters(allData);
      } catch (error) {
        console.error("Error fetching:", error);
      }
      setLoading(false);
    };

    fetchCharacters();
  }, []);

  const totalPages = Math.ceil(characters.length / itemsPerPage);

  const handlePageChange = (page) => {
    currentPage.current = page;
    // trigger re-render
    setCharacters([...characters]);
  };

  const indexOfLast = currentPage.current * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentCharacters = characters.slice(indexOfFirst, indexOfLast);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Rick and Morty Characters</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "15px" }}>
            {currentCharacters.map((char) => (
              <div
                key={char.id}
                style={{
                  border: "1px solid #ccc",
                  borderRadius: "10px",
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                <img src={char.image} alt={char.name} style={{ width: "100%", borderRadius: "8px" }} />
                <h4>{char.name}</h4>
              </div>
            ))}
          </div>

          {/* Pagination buttons */}
          <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => handlePageChange(i + 1)}
                style={{
                  padding: "8px 12px",
                  backgroundColor: currentPage.current === i + 1 ? "lightblue" : "white",
                  border: "1px solid gray",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
