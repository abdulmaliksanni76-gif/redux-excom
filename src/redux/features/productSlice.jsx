import { createSlice } from "@reduxjs/toolkit";
import laptop from '../../assets/laptop.jpg'
import phone from '../../assets/phone.png'
import headphone from '../../assets/headphone.png'
import { Products } from "../../Product";
const initialState = {
    items : Products
}

const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers:{}
})

export default productSlice.reducer