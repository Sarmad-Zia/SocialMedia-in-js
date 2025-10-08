const feed = document.querySelector(".feed");
const dropDrown = document.querySelector(".dropDrown");
const menuBtn = document.querySelector(".menuBtn");
const friendsDiv = document.querySelector("#friendsDiv");
const feedDiv = document.querySelector("#feedDiv");
const eventDiv = document.querySelector("#eventDiv");
const storiesData = document.querySelector('.storiesData')
const friendListData = document.querySelector('.friendListData')

let menuToogle = false;
const toggleBtn = () => {
  menuToogle = !menuToogle;
};

fetch("../stories.json")
  .then((res) => res.json())
  .then((data) => {renderStories(data)
    renderFriendsListForMain(data)
  });
  const renderFriendsListForMain =(stories)=>{
  const storiesHtml = stories.map((story, index) => {
    return `
      <div class="story">
          <div class="userCircle" style=" color:${story.fontColor}; background-color:${story.bgColor}" >${story.initialLetter}</div>
          <div class="storyDetail">
            <h3>${story.name}</h3>
        </div>
        </div>
    `;
  }).join('')
  friendListData.innerHTML=storiesHtml
  }
const renderStories = (stories) => {
const AddStoryHtml = ` <div class="story">
          <div class="userCircle" style=" font-size:20px; color:#0080ff; background-color:#1288fd41" >+</div>
          <div class="storyDetail">
            <h3>Add your Story</h3>
        </div>
      </div>`
  const storiesHtml = stories.map((story, index) => {
    return `
      <div class="story">
          <div class="userCircle" style=" color:${story.fontColor}; background-color:${story.bgColor}" >${story.initialLetter}</div>
          <div class="storyDetail">
            <h3>${story.name}</h3>
            <h4>${story.date} At ${story.time}</h4>
        </div>
        </div>
    `;
  }).join('')
  storiesData.innerHTML=AddStoryHtml+storiesHtml
};

const renderPosts = (posts) => {
  // console.log(posts)
  const feedHtml = posts
    .map((post, index) => {
      return `
        <div class="card" data-index='${index} data-id='${post.post_id}' '>
            <div class="Identity">
                <h4 class="userImage" >${post.user_info.first_name_initial}</h4>
                <h3 class="userName" >${post.user_info.username}</h3>
            </div>
            <h5 class='time' >
                ${post.timestamp}
            </h5>
            <h3 class="descriptionText">
                ${post.description}
            </h3>
            <div class="postImageDiv">
                <img src="${post.post_image_url}" class="postImage" alt="">
            </div>
            <div class="LikeShareComment">
                <div class="likeDiv">
                    <img src="./assets/like.png" alt="">
                    <p>${post.likes}</p>
                </div>
                <div class="commentDiv">
                    <img src="./assets/chat.png" alt="">
                    <p>${post.comments}</p>
                </div>
                <div class="shareDiv">
                    <img src="./assets/share.png" alt="">
                    <p>${post.shares}</p>
                </div>
            </div>
        </div>
        `;
    })
    .join("");

  feed.innerHTML = feedHtml;
};
const renderFriends = (friends) => {
  const friendListHtml = friends
    .map((friend, index) => {
      return `
        <div class='card' data-index='${index}' data-index='#=${friend.id}' >
            <div class="Identity">
                <h4 class="userImage" >${friend.initial}</h4>
                <h3 class="userName" >${friend.name}</h3>
            </div>
            <div class='mutualNBtns' >
                <h3 class='userName'><span style='color:gray' >Mutual:</span>&nbsp&nbsp&nbsp${friend.mutual_friends_count}</h3>
                <div class='btnFriend'>
                    <button class='friend_btn' >${friend.status} </button>
                    <button class='remove_friend_btn' >Remove </button>
                </div>
            </div>
        </div>
         `;
    })
    .join("");
  feed.innerHTML = "";
  feed.innerHTML = friendListHtml;
};
const renderEvent = (events) => {
  const eventHtml = events
    .map((Fevent, index) => {
      return `
        <div class="eventCard">
        <div class='lowerPart'>
            <div class="eventDetails">
            <h4 class="date">${Fevent.date} At ${Fevent.time}</h4>
            <h2 class="eventName">
            ${Fevent.event_name}
            </h2>
            <h3 class="location">${Fevent.location}</h3>
            <div class="InterstedGoing">
            <h3 class="interstedG">
                ${Fevent.interested_count}  interested - ${Fevent.going_count} going
            </h3>
            </div>
        </div>
        <div class="btnsEvent">
            <button class="statusBtn"><img src="./assets/star.png" style="height: 25px; width: 25px;" alt="" class="statusImg"><h4>Interested</h4></button>
            <button class="ShareBtn"><img src="./assets/share.png" style="height: 30px; width: 30px;" alt="" class="shareImg"></button>
        </div>
        </div>
        </div>
        `;
    })
    .join("");
  feed.innerHTML = "";
  feed.innerHTML = eventHtml;
};
menuBtn.addEventListener("click", () => {
  toggleBtn();
  dropDrown.style.display = menuToogle ? "block" : "none";
});

friendsDiv.addEventListener("click", () => {
  console.log("friendbtn works");
  fetch("../friends.json")
    .then((res) => res.json())
    .then((data) => renderFriends(data));
});
feedDiv.addEventListener("click", () => {
  fetch("../FeedData.json")
    .then((res) => res.json())
    .then((data) => renderPosts(data))
    .catch((error) => console.log(error));
});
eventDiv.addEventListener("click", () => {
  console.log("working");
  fetch("../event.json")
    .then((res) => res.json())
    .then((data) => renderEvent(data));
});
document.addEventListener("DOMContentLoaded", () => {
  fetch("../FeedData.json")
    .then((res) => res.json())
    .then((data) => renderPosts(data))
    .catch((error) => console.log(error));
});