import React from 'react'
import Moment from 'react-moment';
import moment from 'moment'

const MomentTime = ({ time }) => {

    let date = new Date(time);
    return (
        <>
            <Moment fromNow>{date}</Moment>
        </>
    )
}

export default React.memo(MomentTime)