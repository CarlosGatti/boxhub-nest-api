import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { EnumRoleFieldUpdateOperationsInput } from '../prisma/enum-role-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { StorageMemberUpdateManyWithoutUserNestedInput } from '../storage-member/storage-member-update-many-without-user-nested.input';
import { LogUpdateManyWithoutUserNestedInput } from '../log/log-update-many-without-user-nested.input';
import { DiscartItemUpdateManyWithoutCreatedByNestedInput } from '../discart-item/discart-item-update-many-without-created-by-nested.input';
import { CommentUpdateManyWithoutUserNestedInput } from '../comment/comment-update-many-without-user-nested.input';
import { RatingUpdateManyWithoutSellerNestedInput } from '../rating/rating-update-many-without-seller-nested.input';
import { RatingUpdateManyWithoutBuyerNestedInput } from '../rating/rating-update-many-without-buyer-nested.input';
import { UserAppAccessUpdateManyWithoutUserNestedInput } from '../user-app-access/user-app-access-update-many-without-user-nested.input';
import { FeedbackUpdateManyWithoutUserNestedInput } from '../feedback/feedback-update-many-without-user-nested.input';
import { HomeOpsHouseholdUpdateManyWithoutOwnerNestedInput } from '../home-ops-household/home-ops-household-update-many-without-owner-nested.input';
import { HomeOpsHouseholdMemberUpdateManyWithoutUserNestedInput } from '../home-ops-household-member/home-ops-household-member-update-many-without-user-nested.input';
import { HomeOpsTaskTemplateUpdateManyWithoutCreatedByNestedInput } from '../home-ops-task-template/home-ops-task-template-update-many-without-created-by-nested.input';
import { HomeOpsTaskTemplateUpdateManyWithoutFixedAssigneeNestedInput } from '../home-ops-task-template/home-ops-task-template-update-many-without-fixed-assignee-nested.input';
import { HomeOpsTaskInstanceUpdateManyWithoutAssigneeNestedInput } from '../home-ops-task-instance/home-ops-task-instance-update-many-without-assignee-nested.input';
import { HomeOpsTaskInstanceUpdateManyWithoutCompletedByNestedInput } from '../home-ops-task-instance/home-ops-task-instance-update-many-without-completed-by-nested.input';
import { HomeOpsWorkloadLedgerUpdateManyWithoutUserNestedInput } from '../home-ops-workload-ledger/home-ops-workload-ledger-update-many-without-user-nested.input';
import { FeedProfileUpdateOneWithoutUserNestedInput } from '../feed-profile/feed-profile-update-one-without-user-nested.input';
import { FeedItemStateUpdateManyWithoutUserNestedInput } from '../feed-item-state/feed-item-state-update-many-without-user-nested.input';
import { FeedEventUpdateManyWithoutUserNestedInput } from '../feed-event/feed-event-update-many-without-user-nested.input';
import { FeedSourceNudgeUpdateManyWithoutUserNestedInput } from '../feed-source-nudge/feed-source-nudge-update-many-without-user-nested.input';
import { FeedSourcePreferenceUpdateManyWithoutUserNestedInput } from '../feed-source-preference/feed-source-preference-update-many-without-user-nested.input';
import { PortfolioUpdateManyWithoutUserNestedInput } from '../portfolio/portfolio-update-many-without-user-nested.input';
import { Type } from 'class-transformer';
import { CashflowCategoryUpdateManyWithoutUserNestedInput } from '../cashflow-category/cashflow-category-update-many-without-user-nested.input';
import { CashflowEntryUpdateManyWithoutUserNestedInput } from '../cashflow-entry/cashflow-entry-update-many-without-user-nested.input';
import { RecurringCashflowUpdateManyWithoutUserNestedInput } from '../recurring-cashflow/recurring-cashflow-update-many-without-user-nested.input';
import { ReviewCardBusinessUpdateManyWithoutUserNestedInput } from '../review-card-business/review-card-business-update-many-without-user-nested.input';
import { ReviewCardProjectUpdateManyWithoutUserNestedInput } from '../review-card-project/review-card-project-update-many-without-user-nested.input';
import { ReviewCardPremiumRequestUpdateManyWithoutUserNestedInput } from '../review-card-premium-request/review-card-premium-request-update-many-without-user-nested.input';
import { BucketGoalUpdateManyWithoutUserNestedInput } from '../bucket-goal/bucket-goal-update-many-without-user-nested.input';
import { BucketShareUpdateManyWithoutUserNestedInput } from '../bucket-share/bucket-share-update-many-without-user-nested.input';
import { BucketVisionBoardUpdateManyWithoutUserNestedInput } from '../bucket-vision-board/bucket-vision-board-update-many-without-user-nested.input';
import { DefinedInternalNoteUpdateManyWithoutAuthorNestedInput } from '../defined-internal-note/defined-internal-note-update-many-without-author-nested.input';
import { DefinedInvoiceUpdateManyWithoutCreatedByNestedInput } from '../defined-invoice/defined-invoice-update-many-without-created-by-nested.input';
import { DefinedProposalUpdateManyWithoutCreatedByNestedInput } from '../defined-proposal/defined-proposal-update-many-without-created-by-nested.input';
import { DefinedOrganizationMemberUpdateManyWithoutUserNestedInput } from '../defined-organization-member/defined-organization-member-update-many-without-user-nested.input';
import { DefinedOrganizationBlogPostUpdateManyWithoutCreatedByNestedInput } from '../defined-organization-blog-post/defined-organization-blog-post-update-many-without-created-by-nested.input';
import { DefinedOrganizationGalleryPostUpdateManyWithoutCreatedByNestedInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-update-many-without-created-by-nested.input';
import { DefinedAcademyCourseUpdateManyWithoutCreatedByNestedInput } from '../defined-academy-course/defined-academy-course-update-many-without-created-by-nested.input';
import { DefinedAcademyResourceUpdateManyWithoutCreatedByNestedInput } from '../defined-academy-resource/defined-academy-resource-update-many-without-created-by-nested.input';
import { DefinedAcademyShortLinkUpdateManyWithoutCreatedByNestedInput } from '../defined-academy-short-link/defined-academy-short-link-update-many-without-created-by-nested.input';
import { DefinedAcademyEnrollmentUpdateManyWithoutUserNestedInput } from '../defined-academy-enrollment/defined-academy-enrollment-update-many-without-user-nested.input';
import { DefinedAcademyLessonProgressUpdateManyWithoutUserNestedInput } from '../defined-academy-lesson-progress/defined-academy-lesson-progress-update-many-without-user-nested.input';
import { DefinedAcademyReferralUpdateManyWithoutReferrerUserNestedInput } from '../defined-academy-referral/defined-academy-referral-update-many-without-referrer-user-nested.input';
import { DefinedAcademyReferralUpdateManyWithoutReferredUserNestedInput } from '../defined-academy-referral/defined-academy-referral-update-many-without-referred-user-nested.input';
import { DefinedAcademyUserCareerProfileUpdateManyWithoutUserNestedInput } from '../defined-academy-user-career-profile/defined-academy-user-career-profile-update-many-without-user-nested.input';
import { CspScheduleUnitMemberUpdateManyWithoutUserNestedInput } from '../csp-schedule-unit-member/csp-schedule-unit-member-update-many-without-user-nested.input';
import { CspScheduleRevisionUpdateManyWithoutCreatedByNestedInput } from '../csp-schedule-revision/csp-schedule-revision-update-many-without-created-by-nested.input';
import { CspScheduleAuditEventUpdateManyWithoutActorNestedInput } from '../csp-schedule-audit-event/csp-schedule-audit-event-update-many-without-actor-nested.input';
import { CspFacilityMemberUpdateManyWithoutUserNestedInput } from '../csp-facility-member/csp-facility-member-update-many-without-user-nested.input';
import { CspHousingAssignmentUpdateManyWithoutVerifiedByNestedInput } from '../csp-housing-assignment/csp-housing-assignment-update-many-without-verified-by-nested.input';
import { CspDeescalationRequestUpdateManyWithoutRequestedByNestedInput } from '../csp-deescalation-request/csp-deescalation-request-update-many-without-requested-by-nested.input';
import { CspDeescalationRequestEventUpdateManyWithoutActorNestedInput } from '../csp-deescalation-request-event/csp-deescalation-request-event-update-many-without-actor-nested.input';
import { CspShiftHandoffUpdateManyWithoutAcknowledgedByNestedInput } from '../csp-shift-handoff/csp-shift-handoff-update-many-without-acknowledged-by-nested.input';
import { CspOperationsAuditEventUpdateManyWithoutActorNestedInput } from '../csp-operations-audit-event/csp-operations-audit-event-update-many-without-actor-nested.input';
import { CspPorterAssignmentUpdateManyWithoutAssignedByNestedInput } from '../csp-porter-assignment/csp-porter-assignment-update-many-without-assigned-by-nested.input';
import { CspPorterAssignmentUpdateManyWithoutEndedByNestedInput } from '../csp-porter-assignment/csp-porter-assignment-update-many-without-ended-by-nested.input';
import { CspPorterAssignmentEventUpdateManyWithoutActorNestedInput } from '../csp-porter-assignment-event/csp-porter-assignment-event-update-many-without-actor-nested.input';
import { CspPorterCalendarExceptionUpdateManyWithoutCreatedByNestedInput } from '../csp-porter-calendar-exception/csp-porter-calendar-exception-update-many-without-created-by-nested.input';
import { BillingCustomerUpdateOneWithoutUserNestedInput } from '../billing-customer/billing-customer-update-one-without-user-nested.input';
import { BillingSubscriptionUpdateManyWithoutUserNestedInput } from '../billing-subscription/billing-subscription-update-many-without-user-nested.input';
import { PomodoroTaskUpdateManyWithoutUserNestedInput } from '../pomodoro-task/pomodoro-task-update-many-without-user-nested.input';
import { PomodoroSessionUpdateManyWithoutUserNestedInput } from '../pomodoro-session/pomodoro-session-update-many-without-user-nested.input';
import { PomodoroUserSettingsUpdateOneWithoutUserNestedInput } from '../pomodoro-user-settings/pomodoro-user-settings-update-one-without-user-nested.input';

@InputType()
export class UserUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    email?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    password?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    firstName?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    lastName?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    nickname?: NullableStringFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    public?: BoolFieldUpdateOperationsInput;

    @Field(() => EnumRoleFieldUpdateOperationsInput, {nullable:true})
    role?: EnumRoleFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    emailVerified?: BoolFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    verificationTokenHash?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    verificationTokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    profilePicture?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    about?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    contactPhone?: NullableStringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    isPremium?: BoolFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    subscriptionId?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    willExpireAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    apartment?: NullableStringFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    isApprovedResident?: BoolFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    isAdmin?: BoolFieldUpdateOperationsInput;

    @Field(() => StorageMemberUpdateManyWithoutUserNestedInput, {nullable:true})
    storageMemberships?: StorageMemberUpdateManyWithoutUserNestedInput;

    @Field(() => LogUpdateManyWithoutUserNestedInput, {nullable:true})
    logs?: LogUpdateManyWithoutUserNestedInput;

    @Field(() => DiscartItemUpdateManyWithoutCreatedByNestedInput, {nullable:true})
    discartItems?: DiscartItemUpdateManyWithoutCreatedByNestedInput;

    @Field(() => CommentUpdateManyWithoutUserNestedInput, {nullable:true})
    comments?: CommentUpdateManyWithoutUserNestedInput;

    @Field(() => RatingUpdateManyWithoutSellerNestedInput, {nullable:true})
    ratingsAsSeller?: RatingUpdateManyWithoutSellerNestedInput;

    @Field(() => RatingUpdateManyWithoutBuyerNestedInput, {nullable:true})
    ratingsAsBuyer?: RatingUpdateManyWithoutBuyerNestedInput;

    @Field(() => UserAppAccessUpdateManyWithoutUserNestedInput, {nullable:true})
    apps?: UserAppAccessUpdateManyWithoutUserNestedInput;

    @Field(() => FeedbackUpdateManyWithoutUserNestedInput, {nullable:true})
    feedbacks?: FeedbackUpdateManyWithoutUserNestedInput;

    @Field(() => HomeOpsHouseholdUpdateManyWithoutOwnerNestedInput, {nullable:true})
    homeOpsHouseholdsOwned?: HomeOpsHouseholdUpdateManyWithoutOwnerNestedInput;

    @Field(() => HomeOpsHouseholdMemberUpdateManyWithoutUserNestedInput, {nullable:true})
    homeOpsHouseholdMemberships?: HomeOpsHouseholdMemberUpdateManyWithoutUserNestedInput;

    @Field(() => HomeOpsTaskTemplateUpdateManyWithoutCreatedByNestedInput, {nullable:true})
    homeOpsTaskTemplatesCreated?: HomeOpsTaskTemplateUpdateManyWithoutCreatedByNestedInput;

    @Field(() => HomeOpsTaskTemplateUpdateManyWithoutFixedAssigneeNestedInput, {nullable:true})
    homeOpsTaskTemplatesAssigned?: HomeOpsTaskTemplateUpdateManyWithoutFixedAssigneeNestedInput;

    @Field(() => HomeOpsTaskInstanceUpdateManyWithoutAssigneeNestedInput, {nullable:true})
    homeOpsTaskInstancesAssigned?: HomeOpsTaskInstanceUpdateManyWithoutAssigneeNestedInput;

    @Field(() => HomeOpsTaskInstanceUpdateManyWithoutCompletedByNestedInput, {nullable:true})
    homeOpsTaskInstancesCompleted?: HomeOpsTaskInstanceUpdateManyWithoutCompletedByNestedInput;

    @Field(() => HomeOpsWorkloadLedgerUpdateManyWithoutUserNestedInput, {nullable:true})
    homeOpsWorkloadLedgers?: HomeOpsWorkloadLedgerUpdateManyWithoutUserNestedInput;

    @Field(() => FeedProfileUpdateOneWithoutUserNestedInput, {nullable:true})
    feedProfile?: FeedProfileUpdateOneWithoutUserNestedInput;

    @Field(() => FeedItemStateUpdateManyWithoutUserNestedInput, {nullable:true})
    feedItemStates?: FeedItemStateUpdateManyWithoutUserNestedInput;

    @Field(() => FeedEventUpdateManyWithoutUserNestedInput, {nullable:true})
    feedEvents?: FeedEventUpdateManyWithoutUserNestedInput;

    @Field(() => FeedSourceNudgeUpdateManyWithoutUserNestedInput, {nullable:true})
    feedSourceNudges?: FeedSourceNudgeUpdateManyWithoutUserNestedInput;

    @Field(() => FeedSourcePreferenceUpdateManyWithoutUserNestedInput, {nullable:true})
    feedSourcePreferences?: FeedSourcePreferenceUpdateManyWithoutUserNestedInput;

    @Field(() => PortfolioUpdateManyWithoutUserNestedInput, {nullable:true})
    @Type(() => PortfolioUpdateManyWithoutUserNestedInput)
    portfolios?: PortfolioUpdateManyWithoutUserNestedInput;

    @Field(() => CashflowCategoryUpdateManyWithoutUserNestedInput, {nullable:true})
    @Type(() => CashflowCategoryUpdateManyWithoutUserNestedInput)
    cashflowCategories?: CashflowCategoryUpdateManyWithoutUserNestedInput;

    @Field(() => CashflowEntryUpdateManyWithoutUserNestedInput, {nullable:true})
    @Type(() => CashflowEntryUpdateManyWithoutUserNestedInput)
    cashflowEntries?: CashflowEntryUpdateManyWithoutUserNestedInput;

    @Field(() => RecurringCashflowUpdateManyWithoutUserNestedInput, {nullable:true})
    @Type(() => RecurringCashflowUpdateManyWithoutUserNestedInput)
    recurringCashflows?: RecurringCashflowUpdateManyWithoutUserNestedInput;

    @Field(() => ReviewCardBusinessUpdateManyWithoutUserNestedInput, {nullable:true})
    reviewCardBusinesses?: ReviewCardBusinessUpdateManyWithoutUserNestedInput;

    @Field(() => ReviewCardProjectUpdateManyWithoutUserNestedInput, {nullable:true})
    reviewCardProjects?: ReviewCardProjectUpdateManyWithoutUserNestedInput;

    @Field(() => ReviewCardPremiumRequestUpdateManyWithoutUserNestedInput, {nullable:true})
    reviewCardPremiumRequests?: ReviewCardPremiumRequestUpdateManyWithoutUserNestedInput;

    @Field(() => BucketGoalUpdateManyWithoutUserNestedInput, {nullable:true})
    bucketGoals?: BucketGoalUpdateManyWithoutUserNestedInput;

    @Field(() => BucketShareUpdateManyWithoutUserNestedInput, {nullable:true})
    bucketShares?: BucketShareUpdateManyWithoutUserNestedInput;

    @Field(() => BucketVisionBoardUpdateManyWithoutUserNestedInput, {nullable:true})
    bucketVisionBoards?: BucketVisionBoardUpdateManyWithoutUserNestedInput;

    @Field(() => DefinedInternalNoteUpdateManyWithoutAuthorNestedInput, {nullable:true})
    definedInternalNotes?: DefinedInternalNoteUpdateManyWithoutAuthorNestedInput;

    @Field(() => DefinedInvoiceUpdateManyWithoutCreatedByNestedInput, {nullable:true})
    @Type(() => DefinedInvoiceUpdateManyWithoutCreatedByNestedInput)
    definedInvoicesCreated?: DefinedInvoiceUpdateManyWithoutCreatedByNestedInput;

    @Field(() => DefinedProposalUpdateManyWithoutCreatedByNestedInput, {nullable:true})
    @Type(() => DefinedProposalUpdateManyWithoutCreatedByNestedInput)
    definedProposalsCreated?: DefinedProposalUpdateManyWithoutCreatedByNestedInput;

    @Field(() => DefinedOrganizationMemberUpdateManyWithoutUserNestedInput, {nullable:true})
    definedOrganizationMemberships?: DefinedOrganizationMemberUpdateManyWithoutUserNestedInput;

    @Field(() => DefinedOrganizationBlogPostUpdateManyWithoutCreatedByNestedInput, {nullable:true})
    definedOrganizationBlogPostsCreated?: DefinedOrganizationBlogPostUpdateManyWithoutCreatedByNestedInput;

    @Field(() => DefinedOrganizationGalleryPostUpdateManyWithoutCreatedByNestedInput, {nullable:true})
    definedGalleryPostsCreated?: DefinedOrganizationGalleryPostUpdateManyWithoutCreatedByNestedInput;

    @Field(() => DefinedAcademyCourseUpdateManyWithoutCreatedByNestedInput, {nullable:true})
    definedAcademyCoursesCreated?: DefinedAcademyCourseUpdateManyWithoutCreatedByNestedInput;

    @Field(() => DefinedAcademyResourceUpdateManyWithoutCreatedByNestedInput, {nullable:true})
    definedAcademyResourcesCreated?: DefinedAcademyResourceUpdateManyWithoutCreatedByNestedInput;

    @Field(() => DefinedAcademyShortLinkUpdateManyWithoutCreatedByNestedInput, {nullable:true})
    definedAcademyShortLinksCreated?: DefinedAcademyShortLinkUpdateManyWithoutCreatedByNestedInput;

    @Field(() => DefinedAcademyEnrollmentUpdateManyWithoutUserNestedInput, {nullable:true})
    definedAcademyEnrollments?: DefinedAcademyEnrollmentUpdateManyWithoutUserNestedInput;

    @Field(() => DefinedAcademyLessonProgressUpdateManyWithoutUserNestedInput, {nullable:true})
    definedAcademyLessonProgress?: DefinedAcademyLessonProgressUpdateManyWithoutUserNestedInput;

    @Field(() => DefinedAcademyReferralUpdateManyWithoutReferrerUserNestedInput, {nullable:true})
    definedAcademyReferralsAsReferrer?: DefinedAcademyReferralUpdateManyWithoutReferrerUserNestedInput;

    @Field(() => DefinedAcademyReferralUpdateManyWithoutReferredUserNestedInput, {nullable:true})
    definedAcademyReferralsAsReferred?: DefinedAcademyReferralUpdateManyWithoutReferredUserNestedInput;

    @Field(() => DefinedAcademyUserCareerProfileUpdateManyWithoutUserNestedInput, {nullable:true})
    definedAcademyCareerProfiles?: DefinedAcademyUserCareerProfileUpdateManyWithoutUserNestedInput;

    @Field(() => CspScheduleUnitMemberUpdateManyWithoutUserNestedInput, {nullable:true})
    cspScheduleUnitMemberships?: CspScheduleUnitMemberUpdateManyWithoutUserNestedInput;

    @Field(() => CspScheduleRevisionUpdateManyWithoutCreatedByNestedInput, {nullable:true})
    cspScheduleRevisionsAuthored?: CspScheduleRevisionUpdateManyWithoutCreatedByNestedInput;

    @Field(() => CspScheduleAuditEventUpdateManyWithoutActorNestedInput, {nullable:true})
    cspScheduleAuditEvents?: CspScheduleAuditEventUpdateManyWithoutActorNestedInput;

    @Field(() => CspFacilityMemberUpdateManyWithoutUserNestedInput, {nullable:true})
    cspFacilityMemberships?: CspFacilityMemberUpdateManyWithoutUserNestedInput;

    @Field(() => CspHousingAssignmentUpdateManyWithoutVerifiedByNestedInput, {nullable:true})
    cspHousingAssignmentsVerified?: CspHousingAssignmentUpdateManyWithoutVerifiedByNestedInput;

    @Field(() => CspDeescalationRequestUpdateManyWithoutRequestedByNestedInput, {nullable:true})
    cspDeescalationRequestsCreated?: CspDeescalationRequestUpdateManyWithoutRequestedByNestedInput;

    @Field(() => CspDeescalationRequestEventUpdateManyWithoutActorNestedInput, {nullable:true})
    cspDeescalationEvents?: CspDeescalationRequestEventUpdateManyWithoutActorNestedInput;

    @Field(() => CspShiftHandoffUpdateManyWithoutAcknowledgedByNestedInput, {nullable:true})
    cspShiftHandoffsAcknowledged?: CspShiftHandoffUpdateManyWithoutAcknowledgedByNestedInput;

    @Field(() => CspOperationsAuditEventUpdateManyWithoutActorNestedInput, {nullable:true})
    cspOperationsAuditEvents?: CspOperationsAuditEventUpdateManyWithoutActorNestedInput;

    @Field(() => CspPorterAssignmentUpdateManyWithoutAssignedByNestedInput, {nullable:true})
    cspPorterAssignmentsAssigned?: CspPorterAssignmentUpdateManyWithoutAssignedByNestedInput;

    @Field(() => CspPorterAssignmentUpdateManyWithoutEndedByNestedInput, {nullable:true})
    cspPorterAssignmentsEnded?: CspPorterAssignmentUpdateManyWithoutEndedByNestedInput;

    @Field(() => CspPorterAssignmentEventUpdateManyWithoutActorNestedInput, {nullable:true})
    cspPorterAssignmentEvents?: CspPorterAssignmentEventUpdateManyWithoutActorNestedInput;

    @Field(() => CspPorterCalendarExceptionUpdateManyWithoutCreatedByNestedInput, {nullable:true})
    cspPorterCalendarExceptions?: CspPorterCalendarExceptionUpdateManyWithoutCreatedByNestedInput;

    @Field(() => BillingCustomerUpdateOneWithoutUserNestedInput, {nullable:true})
    billingCustomer?: BillingCustomerUpdateOneWithoutUserNestedInput;

    @Field(() => BillingSubscriptionUpdateManyWithoutUserNestedInput, {nullable:true})
    billingSubscriptions?: BillingSubscriptionUpdateManyWithoutUserNestedInput;

    @Field(() => PomodoroTaskUpdateManyWithoutUserNestedInput, {nullable:true})
    pomodoroTasks?: PomodoroTaskUpdateManyWithoutUserNestedInput;

    @Field(() => PomodoroSessionUpdateManyWithoutUserNestedInput, {nullable:true})
    pomodoroSessions?: PomodoroSessionUpdateManyWithoutUserNestedInput;

    @Field(() => PomodoroUserSettingsUpdateOneWithoutUserNestedInput, {nullable:true})
    pomodoroSettings?: PomodoroUserSettingsUpdateOneWithoutUserNestedInput;
}
