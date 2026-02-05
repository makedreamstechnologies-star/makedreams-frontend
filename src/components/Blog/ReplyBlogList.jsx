import { memo, useCallback, useState } from "react";
import { generateColorFromString, generateTextColorFromString, getInitials } from "../../utils/profileLogo";
import { NavLink } from "react-router-dom";

const ReplyBlogList = ({ curComment, handleSecondReply }) => {

    const [visibleReplies, setVisibleReplies] = useState({});

    const handleReadMoreReply = useCallback((commentId) => {
        setVisibleReplies(prev => ({
            ...prev,
            [commentId]: (prev[commentId] || 3) + 3
        }));
    }, []);

    const onReply = useCallback(
        (id, name) => handleSecondReply(id, name)
    , [handleSecondReply]);

  return (
    <>
        {curComment.replies.length !== 0 && (() => {
            const visibleReplyCount = visibleReplies[curComment._id] || 3;
            return (
                <ul>
                    {curComment.replies.slice(0, visibleReplyCount).map((curReply, index)=>{
                        const name = getInitials(curReply.replyBy);
                        const uniqueKey = `${curReply.replyBy}${curReply.replierEmail}`;
                        const bgColor = generateColorFromString(uniqueKey);
                        const textColor = generateTextColorFromString(uniqueKey);
                        return (
                            <li key={index}>
                                <div className="replyWrap">
                                    {/* <div className="commenterImg" style={{backgroundColor: bgColor, color: textColor}}> */}
                                    <div className="replierImg" style={{backgroundColor: bgColor, color: textColor}}>
                                        <div className="d-flex justify-content-center align-items-center">{name}</div>
                                    </div>
                                    <div className="fullComment">
                                        <div className="commentMeta">
                                            <p className="pull-left">{curReply.replyBy}, {curReply.createdOn}</p>
                                            <NavLink className="pull-right" onClick={()=>onReply(curComment._id, curReply.replyBy)}>reply</NavLink>
                                            <div className="clearfix"></div>
                                        </div>
                                        <p>{curReply.replyText}</p>
                                    </div>
                                    <div className="clearfix"></div>
                                </div>
                            </li>
                        )})
                    }
                    {curComment.replies.length > visibleReplyCount &&
                        <div className="d-flex justify-content-end">
                            <p onClick={() => handleReadMoreReply(curComment._id)} className="view-more mb-4">See Replies</p>
                        </div>
                    }
                </ul>
            );
        })()}
    </>
  )
}

export default memo(ReplyBlogList);