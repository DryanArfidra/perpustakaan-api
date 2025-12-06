import { Router } from 'express';
import { MemberController } from '../controllers/member.controller';
import { 
  memberCreateValidation, 
  memberUpdateValidation, 
  memberQueryValidation, 
  memberIdValidation 
} from '../validations/member.validation';

export class MemberRoutes {
  public router: Router;
  private memberController: MemberController;

  constructor() {
    this.router = Router();
    this.memberController = new MemberController();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    // GET all members with filters
    this.router.get(
      '/',
      memberQueryValidation(),
      this.memberController.getAllMembers
    );

    // GET member by ID
    this.router.get(
      '/:id',
      memberIdValidation(),
      this.memberController.getMemberById
    );

    // POST create new member
    this.router.post(
      '/',
      memberCreateValidation(),
      this.memberController.createMember
    );

    // PUT update member
    this.router.put(
      '/:id',
      memberUpdateValidation(),
      this.memberController.updateMember
    );

    // DELETE member
    this.router.delete(
      '/:id',
      memberIdValidation(),
      this.memberController.deleteMember
    );
  }

  public getRouter(): Router {
    return this.router;
  }
}