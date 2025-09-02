import { createSlice } from '@reduxjs/toolkit';

const searchSlice = createSlice({
  name: 'search',
  initialState: {
    unitArea: '',
    propertyType: '',
    location: '',
  },
  reducers: {
    setUnitArea: (state, action) => { state.unitArea = action.payload; },
    setPropertyType: (state, action) => { state.propertyType = action.payload; },
    setLocation: (state, action) => { state.location = action.payload; },
  },
});

export const { setUnitArea, setPropertyType, setLocation } = searchSlice.actions;
export default searchSlice.reducer;

