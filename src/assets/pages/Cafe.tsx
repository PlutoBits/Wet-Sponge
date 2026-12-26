import { auth } from "#/Config/FirebaseConfig";
import { Post, UsePosts } from "#/Config/Functions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "react-toastify";
import PostCard from "../components/Cards/PostCards";

function Cafe() {
  const [TextareaData, SetTextareaData] = useState("");
  const { posts, loading } = UsePosts();
  const HandlePost = async () => {
    const user = auth.currentUser;
    if (!user?.uid) {
      toast.error("Something broke on our side. Try refreshing.");
      return;
    } else if (!user?.emailVerified) {
      toast.info("In order to post you will need to Verify Your email.");
      return;
    } else if (TextareaData === "") {
      toast.error("In order to post please enter something.");
      return;
    } else if (TextareaData.length < 1000) {
      toast.info("The Post must be under 1000 letters.");
      return;
    }
    try {
      await Post(TextareaData);
      SetTextareaData("");
      toast.success("Your post has been Posted.");
    } catch (e) {
      console.log(e);
      toast.error(
        "Something broke on our side while posting please try again later.",
      );
    }
  };
  return (
    <>
      <div className="intro">
        <div className="handing">CAFE</div>
        <div className="title">
          Fan art, theories, chapter talk, and studio chatter.
        </div>
        <div className="aboutwebsite">
          Create posts and react to the Wet Sponge signal.
        </div>
        <div className="postArea">
          <form onSubmit={(e) => e.preventDefault()}>
            <Textarea
              placeholder="Share a theory, fan art note, or chapter reaction..."
              className="TextArea"
              value={TextareaData}
              onChange={(e) => SetTextareaData(e.target.value)}
            ></Textarea>
            <Button className={"TextAreaPostbtn"} onClick={() => HandlePost()}>
              Post
            </Button>
          </form>
        </div>
        <div className="PostsArea">
          {posts?.map((post, i) => (
            <PostCard text={post.text} key={i} ProfileKind="Cat" />
          ))}
        </div>
      </div>
    </>
  );
}

export default Cafe;
