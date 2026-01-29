// PostCard.js
//👍 likes | 👎 dislikes | 👁️ views
export default function PostCard({ title, body, tags, reactions, views }) {
  return (
    <div>
        <div className="postCard">
          <h4>{title}</h4>
          <span> {body}</span>
          <div style={{maxWidth:"17%"}}>
            <ul>
            {tags?.map((tag, idx) =>
              <span key ={idx}>
               <li>#{tag}</li>
              </span>
               )
              }
          </ul>
        </div>

        <p> 👍{reactions?.likes} | 👎{reactions?.dislikes} | 👁️ {views} views</p>
        </div>


    </div>
  );
}
