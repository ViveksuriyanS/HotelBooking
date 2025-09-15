import React, { useEffect, useState } from 'react'
import { getRoomTypes } from '../utils/ApiFunctions'

const RoomTypeSelector = ({handleRoomInputChange, newRoom}) => {
    // const roomTypes = ["Single", "Double", "Suite", "Deluxe", "Family"]
    const [roomTypes, setRoomTypes] = useState([""])
    const [showNewRoomTypeInput, setShowNewRoomTypeInput] = useState(false)
    const [newRoomType, setNewRoomType] = useState("")
    useEffect(() => {
        getRoomTypes().then((data) => {
                setRoomTypes(data)
        })
    }, [])
   
    const handleRoomTypeInputChange = (e) => {
        setNewRoomType(e.target.value)
    }
    
    const handleAddNewRoomType = (e) => {
        if(newRoomType !== "") {
            setRoomTypes([...roomTypes, newRoomType])
            setNewRoomType("")
            setShowNewRoomTypeInput(false)
        }
    }
  return (
    <>
        {roomTypes.length > 0 && (
        <div className="mb-3">
            <select id="roomType" name='roomType' value={newRoom.roomType} onChange={(e) => {
                if(e.target.value === "addNew") {
                    setShowNewRoomTypeInput(true)
                } else {
                    handleRoomInputChange(e)
                }
            }}>
            <option value={""}>Select Room Type</option>
            <option value={"Add New"}>Add New</option>
            {roomTypes.map((type, index) => (
                <option key={index} value={type}>{type}</option>
            ))}
            </select>
            {showNewRoomTypeInput && (
                <div className='input-group'>
                    <input className='form-control' type="text" placeholder='Enter new room type' onChange={handleNewRoomTypeInputChange} />
                    <button className='btn btn-hotel' type='button' onClick={handleAddNewRoomType}>Add</button>
                </div>
            )}
        </div>
        )}
    </>
  )
}

export default RoomTypeSelector