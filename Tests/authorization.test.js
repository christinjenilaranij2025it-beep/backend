//if the middleware calls the next function and passes the request to the next
//if role is decided if u take other role to be precise if the access denied check returns 403 and returns the msg
let accessroles=require('../middleware/authorization')
//describe is a method to group interrelated test cases
describe('Auth tests',()=>{
test('is auth middleware calling the next function ??',()=>{
//arrange the scenario
let req={users:{role:"admin"}}
let res={}
let next=jest.fn()
//act on a scenario
accessroles("admin")(req,res,next)
//assert
expect(next).toHaveBeenCalled()



})
test('if access denied will it return 403 or any msg?',()=>{
//arrange
let req={users:{role:"buyer"}}
let res={
status: jest.fn().mockReturnThis(),
json:jest.fn()
}
let next=jest.fn()
//act
accessroles("admin","seller")(req,res,next)
//assert
expect(res.status).toHaveBeenCalledWith(403)
expect(res.json).toHaveBeenCalledWith({msg:"access denied"})
expect(next).not.toHaveBeenCalled()
})
})
