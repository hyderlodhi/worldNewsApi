let input = document.getElementById('search');
let newsContainer = document.getElementById('newsContainer');

let getNews = async () => {
    const query = input.value.trim(); // get current input
    if (!query) {
        alert("Please enter a search term!");
        return;
    }

    const api = `https://api.worldnewsapi.com/search-news?text=${encodeURIComponent(query)}&language=en&earliest-publish-date=2026-01-30`;

    try {
        const response = await fetch(api, {
            method: "GET",
            headers: {
                "x-api-key": "f1a03ad6d422444683f61710ef6c267f"
            }
        });

        const result = await response.json();
        // console.log(result); // your news data
        newsContainer.innerHTML = ""
        var data = result
        console.log(data)

        result.news.forEach(item => {
            console.log(item.category)
            newsContainer.innerHTML += `
<div class="news-card">
    <img src="${item.image}" alt="news image">
    <div class="news-content">
        <h3>${item.title}</h3>
        <p class="meta">
            <span class="date">${item.publish_date}</span> | 
            <span class="category">${item.category}</span> | 
            <span class="author">${item.author ? item.author : 'Unknown'}</span>
        </p>
        <p class="summary">
            ${item.summary}
        </p>
        <div class="tags">
            ${item.tags ? item.tags.map(tag => `<span class="tag">${tag}</span>`).join(' ') : ''}
        </div>
        <p class="extra-info">
            Reading Time: ${item.reading_time ? item.reading_time + ' min' : 'N/A'}
        </p>
        <a href="${item.url}" target="_blank" class="read-more">Read Full Article</a>
    </div>
</div>`;


        });

    } catch (error) {
        console.error("Error fetching news:", error);
    }
};

// Call getNews when user presses Enter
input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        getNews();
    }
});
