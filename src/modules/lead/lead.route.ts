import { Router } from "express";
import { requireAdmin } from "../../middlewares/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { getLeads, removeLead, submitLead } from "./lead.controller";
import {
  createLeadSchema,
  deleteLeadSchema,
  listLeadsSchema,
} from "./lead.validation";

const router = Router();

router.post("/", validate(createLeadSchema), submitLead);
router.get("/", requireAdmin, validate(listLeadsSchema), getLeads);
router.delete("/:id", requireAdmin, validate(deleteLeadSchema), removeLead);

export const leadRoutes = router;
