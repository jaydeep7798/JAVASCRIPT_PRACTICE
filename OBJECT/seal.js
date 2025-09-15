const college = {
    name: 'SSBT'
  };
  Object.seal(college);
  
  // Attempt to add a new property
  college.name = 'MET'; 
  console.log(college.name); 
  
  // Modify an existing property
  college.name = 'Modified Value'; // This will succeed
  console.log(college.name); 
  
  // Attempt to delete a property
  delete college.name; // This will fail silently beacuse as we are seal the object 
  console.log(college.name);
  
  // Check if the object is sealed
  console.log(Object.isSealed(college)); // true

//=====================================================================================================================
  
//Key Points

//Object.seal()----->

//Modification Allowed:

// Existing properties can be modified (both value and writable status).
// New properties cannot be added.or deleted
// Existing properties cannot be deleted.
// Configurable Status:

// Properties remain configurable, but you cannot change the configurability of the properties.
// Use Case:

// Use seal when you want to prevent the addition or removal of properties but still allow changes to existing properties.

//=========================================================================================================================

// Object.freeze()---------->

// No Modifications Allowed:
// Existing properties cannot be modified, added, or deleted.
// Non-Configurable:
// All properties become non-configurable and non-writable.
// Use Case:
// Use freeze when you want to make an object completely immutable.

//========================================================================================================================