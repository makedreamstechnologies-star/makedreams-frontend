import { memo, useCallback, useMemo, useState } from "react";
import { generateColorFromString, generateTextColorFromString, getInitials } from "../../utils/profileLogo";
import ReplyBlogList from "./ReplyBlogList";
import { NavLink } from "react-router-dom";

const CommentBlogList = ({ comments, handleReply, handleSecondReply }) => {

    const commentCount = 3;
    const [visibleCommCount, setVisibleCommCount] = useState(commentCount);

    const visibleComments = useMemo(() =>comments.slice(0, visibleCommCount), [comments, visibleCommCount]);

    const handleReadMoreCom = useCallback(()=>{
        setVisibleCommCount(prev => prev + commentCount);
    }, []);

    const onReply = useCallback(
        (id, name) => handleReply(id, name)
    , [handleReply]);

  return (
    <ol>
        { visibleComments && visibleComments.map((curComment, index)=>{
            const name = getInitials(curComment.commenterName);
            const uniqueKey = `${curComment.commenterName}${curComment.commentEmail}`;
            const bgColor = generateColorFromString(uniqueKey);
            const textColor = generateTextColorFromString(uniqueKey);
            return(
                <li key={index}>
                    <div className="commentWrap">
                        <div className="commenterImg" style={{backgroundColor: bgColor, color: textColor}}>
                            <div className="d-flex justify-content-center align-items-center">{name}</div>
                        </div>
                        <div className="fullComment">
                            <div className="commentMeta">
                                <p className="pull-left">{curComment.commenterName}, {curComment.createdOn}</p>
                                <NavLink className="pull-right" onClick={()=>onReply(curComment._id, curComment.commenterName)}>reply</NavLink>
                                <div className="clearfix"></div>
                            </div>
                            <p>{curComment.commentText}</p>
                        </div>
                        <div className="clearfix"></div>
                    </div>
                    {/* {curComment.replies.length !== 0 && (() => {
                        const visibleReplyCount = visibleReplies[curComment._id] || 1;
                        return ( */}
                            <ReplyBlogList curComment={curComment} handleSecondReply={handleSecondReply}/>
                        {/* );
                    })()} */}
                </li>
            )
        })}
        {visibleComments.length < comments.length ?
            <div className="d-flex justify-content-end">
                <p onClick={handleReadMoreCom} className="view-more mt-4 mb-2">See More</p>
            </div>
            :
            null
        }
    </ol>
  )
}

export default memo(CommentBlogList);