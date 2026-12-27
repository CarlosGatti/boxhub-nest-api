import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Role } from '../prisma/role.enum';
import { StorageMemberCreateNestedManyWithoutUserInput } from '../storage-member/storage-member-create-nested-many-without-user.input';
import { LogCreateNestedManyWithoutUserInput } from '../log/log-create-nested-many-without-user.input';
import { DiscartItemCreateNestedManyWithoutCreatedByInput } from '../discart-item/discart-item-create-nested-many-without-created-by.input';
import { CommentCreateNestedManyWithoutUserInput } from '../comment/comment-create-nested-many-without-user.input';
import { RatingCreateNestedManyWithoutSellerInput } from '../rating/rating-create-nested-many-without-seller.input';
import { RatingCreateNestedManyWithoutBuyerInput } from '../rating/rating-create-nested-many-without-buyer.input';
import { UserAppAccessCreateNestedManyWithoutUserInput } from '../user-app-access/user-app-access-create-nested-many-without-user.input';
import { FeedbackCreateNestedManyWithoutUserInput } from '../feedback/feedback-create-nested-many-without-user.input';
import { HomeOpsHouseholdCreateNestedManyWithoutOwnerInput } from '../home-ops-household/home-ops-household-create-nested-many-without-owner.input';
import { HomeOpsHouseholdMemberCreateNestedManyWithoutUserInput } from '../home-ops-household-member/home-ops-household-member-create-nested-many-without-user.input';
import { HomeOpsTaskTemplateCreateNestedManyWithoutCreatedByInput } from '../home-ops-task-template/home-ops-task-template-create-nested-many-without-created-by.input';
import { HomeOpsTaskTemplateCreateNestedManyWithoutFixedAssigneeInput } from '../home-ops-task-template/home-ops-task-template-create-nested-many-without-fixed-assignee.input';
import { HomeOpsTaskInstanceCreateNestedManyWithoutAssigneeInput } from '../home-ops-task-instance/home-ops-task-instance-create-nested-many-without-assignee.input';
import { HomeOpsTaskInstanceCreateNestedManyWithoutCompletedByInput } from '../home-ops-task-instance/home-ops-task-instance-create-nested-many-without-completed-by.input';
import { HomeOpsWorkloadLedgerCreateNestedManyWithoutUserInput } from '../home-ops-workload-ledger/home-ops-workload-ledger-create-nested-many-without-user.input';
import { FeedProfileCreateNestedOneWithoutUserInput } from '../feed-profile/feed-profile-create-nested-one-without-user.input';
import { FeedItemStateCreateNestedManyWithoutUserInput } from '../feed-item-state/feed-item-state-create-nested-many-without-user.input';
import { FeedEventCreateNestedManyWithoutUserInput } from '../feed-event/feed-event-create-nested-many-without-user.input';
import { FeedSourceNudgeCreateNestedManyWithoutUserInput } from '../feed-source-nudge/feed-source-nudge-create-nested-many-without-user.input';
import { FeedSourcePreferenceCreateNestedManyWithoutUserInput } from '../feed-source-preference/feed-source-preference-create-nested-many-without-user.input';
import { PortfolioCreateNestedManyWithoutUserInput } from '../portfolio/portfolio-create-nested-many-without-user.input';
import { Type } from 'class-transformer';
import { CashflowCategoryCreateNestedManyWithoutUserInput } from '../cashflow-category/cashflow-category-create-nested-many-without-user.input';
import { CashflowEntryCreateNestedManyWithoutUserInput } from '../cashflow-entry/cashflow-entry-create-nested-many-without-user.input';
import { RecurringCashflowCreateNestedManyWithoutUserInput } from '../recurring-cashflow/recurring-cashflow-create-nested-many-without-user.input';
import { ReviewCardBusinessCreateNestedManyWithoutUserInput } from '../review-card-business/review-card-business-create-nested-many-without-user.input';
import { ReviewCardProjectCreateNestedManyWithoutUserInput } from '../review-card-project/review-card-project-create-nested-many-without-user.input';
import { ReviewCardPremiumRequestCreateNestedManyWithoutUserInput } from '../review-card-premium-request/review-card-premium-request-create-nested-many-without-user.input';
import { BucketGoalCreateNestedManyWithoutUserInput } from '../bucket-goal/bucket-goal-create-nested-many-without-user.input';
import { BucketShareCreateNestedManyWithoutUserInput } from '../bucket-share/bucket-share-create-nested-many-without-user.input';
import { BucketVisionBoardCreateNestedManyWithoutUserInput } from '../bucket-vision-board/bucket-vision-board-create-nested-many-without-user.input';
import { DefinedInternalNoteCreateNestedManyWithoutAuthorInput } from '../defined-internal-note/defined-internal-note-create-nested-many-without-author.input';
import { DefinedInvoiceCreateNestedManyWithoutCreatedByInput } from '../defined-invoice/defined-invoice-create-nested-many-without-created-by.input';
import { DefinedProposalCreateNestedManyWithoutCreatedByInput } from '../defined-proposal/defined-proposal-create-nested-many-without-created-by.input';
import { DefinedOrganizationMemberCreateNestedManyWithoutUserInput } from '../defined-organization-member/defined-organization-member-create-nested-many-without-user.input';
import { DefinedOrganizationBlogPostCreateNestedManyWithoutCreatedByInput } from '../defined-organization-blog-post/defined-organization-blog-post-create-nested-many-without-created-by.input';
import { DefinedOrganizationGalleryPostCreateNestedManyWithoutCreatedByInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-create-nested-many-without-created-by.input';
import { DefinedAcademyCourseCreateNestedManyWithoutCreatedByInput } from '../defined-academy-course/defined-academy-course-create-nested-many-without-created-by.input';
import { DefinedAcademyResourceCreateNestedManyWithoutCreatedByInput } from '../defined-academy-resource/defined-academy-resource-create-nested-many-without-created-by.input';
import { DefinedAcademyShortLinkCreateNestedManyWithoutCreatedByInput } from '../defined-academy-short-link/defined-academy-short-link-create-nested-many-without-created-by.input';
import { DefinedAcademyEnrollmentCreateNestedManyWithoutUserInput } from '../defined-academy-enrollment/defined-academy-enrollment-create-nested-many-without-user.input';
import { DefinedAcademyLessonProgressCreateNestedManyWithoutUserInput } from '../defined-academy-lesson-progress/defined-academy-lesson-progress-create-nested-many-without-user.input';
import { DefinedAcademyReferralCreateNestedManyWithoutReferrerUserInput } from '../defined-academy-referral/defined-academy-referral-create-nested-many-without-referrer-user.input';
import { DefinedAcademyReferralCreateNestedManyWithoutReferredUserInput } from '../defined-academy-referral/defined-academy-referral-create-nested-many-without-referred-user.input';
import { DefinedAcademyUserCareerProfileCreateNestedManyWithoutUserInput } from '../defined-academy-user-career-profile/defined-academy-user-career-profile-create-nested-many-without-user.input';
import { CspScheduleUnitMemberCreateNestedManyWithoutUserInput } from '../csp-schedule-unit-member/csp-schedule-unit-member-create-nested-many-without-user.input';
import { CspScheduleRevisionCreateNestedManyWithoutCreatedByInput } from '../csp-schedule-revision/csp-schedule-revision-create-nested-many-without-created-by.input';
import { CspScheduleAuditEventCreateNestedManyWithoutActorInput } from '../csp-schedule-audit-event/csp-schedule-audit-event-create-nested-many-without-actor.input';
import { CspFacilityMemberCreateNestedManyWithoutUserInput } from '../csp-facility-member/csp-facility-member-create-nested-many-without-user.input';
import { CspHousingAssignmentCreateNestedManyWithoutVerifiedByInput } from '../csp-housing-assignment/csp-housing-assignment-create-nested-many-without-verified-by.input';
import { CspDeescalationRequestCreateNestedManyWithoutRequestedByInput } from '../csp-deescalation-request/csp-deescalation-request-create-nested-many-without-requested-by.input';
import { CspDeescalationRequestEventCreateNestedManyWithoutActorInput } from '../csp-deescalation-request-event/csp-deescalation-request-event-create-nested-many-without-actor.input';
import { CspShiftHandoffCreateNestedManyWithoutAcknowledgedByInput } from '../csp-shift-handoff/csp-shift-handoff-create-nested-many-without-acknowledged-by.input';
import { CspOperationsAuditEventCreateNestedManyWithoutActorInput } from '../csp-operations-audit-event/csp-operations-audit-event-create-nested-many-without-actor.input';
import { CspPorterAssignmentCreateNestedManyWithoutAssignedByInput } from '../csp-porter-assignment/csp-porter-assignment-create-nested-many-without-assigned-by.input';
import { CspPorterAssignmentCreateNestedManyWithoutEndedByInput } from '../csp-porter-assignment/csp-porter-assignment-create-nested-many-without-ended-by.input';
import { CspPorterAssignmentEventCreateNestedManyWithoutActorInput } from '../csp-porter-assignment-event/csp-porter-assignment-event-create-nested-many-without-actor.input';
import { CspPorterCalendarExceptionCreateNestedManyWithoutCreatedByInput } from '../csp-porter-calendar-exception/csp-porter-calendar-exception-create-nested-many-without-created-by.input';
import { BillingCustomerCreateNestedOneWithoutUserInput } from '../billing-customer/billing-customer-create-nested-one-without-user.input';
import { BillingSubscriptionCreateNestedManyWithoutUserInput } from '../billing-subscription/billing-subscription-create-nested-many-without-user.input';
import { PomodoroTaskCreateNestedManyWithoutUserInput } from '../pomodoro-task/pomodoro-task-create-nested-many-without-user.input';
import { PomodoroSessionCreateNestedManyWithoutUserInput } from '../pomodoro-session/pomodoro-session-create-nested-many-without-user.input';
import { PomodoroUserSettingsCreateNestedOneWithoutUserInput } from '../pomodoro-user-settings/pomodoro-user-settings-create-nested-one-without-user.input';

@InputType()
export class UserCreateInput {

    @Field(() => String, {nullable:false})
    email!: string;

    @Field(() => String, {nullable:false})
    password!: string;

    @Field(() => String, {nullable:false})
    firstName!: string;

    @Field(() => String, {nullable:false})
    lastName!: string;

    @Field(() => String, {nullable:true})
    nickname?: string;

    @Field(() => Boolean, {nullable:true})
    public?: boolean;

    @Field(() => Role, {nullable:true})
    role?: keyof typeof Role;

    @Field(() => Boolean, {nullable:true})
    emailVerified?: boolean;

    @Field(() => String, {nullable:true})
    verificationTokenHash?: string;

    @Field(() => Date, {nullable:true})
    verificationTokenExpiresAt?: Date | string;

    @Field(() => String, {nullable:true})
    profilePicture?: string;

    @Field(() => String, {nullable:true})
    about?: string;

    @Field(() => String, {nullable:true})
    contactPhone?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => Boolean, {nullable:true})
    isPremium?: boolean;

    @Field(() => String, {nullable:true})
    subscriptionId?: string;

    @Field(() => Date, {nullable:true})
    expiresAt?: Date | string;

    @Field(() => Date, {nullable:true})
    willExpireAt?: Date | string;

    @Field(() => String, {nullable:true})
    apartment?: string;

    @Field(() => Boolean, {nullable:true})
    isApprovedResident?: boolean;

    @Field(() => Boolean, {nullable:true})
    isAdmin?: boolean;

    @Field(() => StorageMemberCreateNestedManyWithoutUserInput, {nullable:true})
    storageMemberships?: StorageMemberCreateNestedManyWithoutUserInput;

    @Field(() => LogCreateNestedManyWithoutUserInput, {nullable:true})
    logs?: LogCreateNestedManyWithoutUserInput;

    @Field(() => DiscartItemCreateNestedManyWithoutCreatedByInput, {nullable:true})
    discartItems?: DiscartItemCreateNestedManyWithoutCreatedByInput;

    @Field(() => CommentCreateNestedManyWithoutUserInput, {nullable:true})
    comments?: CommentCreateNestedManyWithoutUserInput;

    @Field(() => RatingCreateNestedManyWithoutSellerInput, {nullable:true})
    ratingsAsSeller?: RatingCreateNestedManyWithoutSellerInput;

    @Field(() => RatingCreateNestedManyWithoutBuyerInput, {nullable:true})
    ratingsAsBuyer?: RatingCreateNestedManyWithoutBuyerInput;

    @Field(() => UserAppAccessCreateNestedManyWithoutUserInput, {nullable:true})
    apps?: UserAppAccessCreateNestedManyWithoutUserInput;

    @Field(() => FeedbackCreateNestedManyWithoutUserInput, {nullable:true})
    feedbacks?: FeedbackCreateNestedManyWithoutUserInput;

    @Field(() => HomeOpsHouseholdCreateNestedManyWithoutOwnerInput, {nullable:true})
    homeOpsHouseholdsOwned?: HomeOpsHouseholdCreateNestedManyWithoutOwnerInput;

    @Field(() => HomeOpsHouseholdMemberCreateNestedManyWithoutUserInput, {nullable:true})
    homeOpsHouseholdMemberships?: HomeOpsHouseholdMemberCreateNestedManyWithoutUserInput;

    @Field(() => HomeOpsTaskTemplateCreateNestedManyWithoutCreatedByInput, {nullable:true})
    homeOpsTaskTemplatesCreated?: HomeOpsTaskTemplateCreateNestedManyWithoutCreatedByInput;

    @Field(() => HomeOpsTaskTemplateCreateNestedManyWithoutFixedAssigneeInput, {nullable:true})
    homeOpsTaskTemplatesAssigned?: HomeOpsTaskTemplateCreateNestedManyWithoutFixedAssigneeInput;

    @Field(() => HomeOpsTaskInstanceCreateNestedManyWithoutAssigneeInput, {nullable:true})
    homeOpsTaskInstancesAssigned?: HomeOpsTaskInstanceCreateNestedManyWithoutAssigneeInput;

    @Field(() => HomeOpsTaskInstanceCreateNestedManyWithoutCompletedByInput, {nullable:true})
    homeOpsTaskInstancesCompleted?: HomeOpsTaskInstanceCreateNestedManyWithoutCompletedByInput;

    @Field(() => HomeOpsWorkloadLedgerCreateNestedManyWithoutUserInput, {nullable:true})
    homeOpsWorkloadLedgers?: HomeOpsWorkloadLedgerCreateNestedManyWithoutUserInput;

    @Field(() => FeedProfileCreateNestedOneWithoutUserInput, {nullable:true})
    feedProfile?: FeedProfileCreateNestedOneWithoutUserInput;

    @Field(() => FeedItemStateCreateNestedManyWithoutUserInput, {nullable:true})
    feedItemStates?: FeedItemStateCreateNestedManyWithoutUserInput;

    @Field(() => FeedEventCreateNestedManyWithoutUserInput, {nullable:true})
    feedEvents?: FeedEventCreateNestedManyWithoutUserInput;

    @Field(() => FeedSourceNudgeCreateNestedManyWithoutUserInput, {nullable:true})
    feedSourceNudges?: FeedSourceNudgeCreateNestedManyWithoutUserInput;

    @Field(() => FeedSourcePreferenceCreateNestedManyWithoutUserInput, {nullable:true})
    feedSourcePreferences?: FeedSourcePreferenceCreateNestedManyWithoutUserInput;

    @Field(() => PortfolioCreateNestedManyWithoutUserInput, {nullable:true})
    @Type(() => PortfolioCreateNestedManyWithoutUserInput)
    portfolios?: PortfolioCreateNestedManyWithoutUserInput;

    @Field(() => CashflowCategoryCreateNestedManyWithoutUserInput, {nullable:true})
    @Type(() => CashflowCategoryCreateNestedManyWithoutUserInput)
    cashflowCategories?: CashflowCategoryCreateNestedManyWithoutUserInput;

    @Field(() => CashflowEntryCreateNestedManyWithoutUserInput, {nullable:true})
    @Type(() => CashflowEntryCreateNestedManyWithoutUserInput)
    cashflowEntries?: CashflowEntryCreateNestedManyWithoutUserInput;

    @Field(() => RecurringCashflowCreateNestedManyWithoutUserInput, {nullable:true})
    @Type(() => RecurringCashflowCreateNestedManyWithoutUserInput)
    recurringCashflows?: RecurringCashflowCreateNestedManyWithoutUserInput;

    @Field(() => ReviewCardBusinessCreateNestedManyWithoutUserInput, {nullable:true})
    reviewCardBusinesses?: ReviewCardBusinessCreateNestedManyWithoutUserInput;

    @Field(() => ReviewCardProjectCreateNestedManyWithoutUserInput, {nullable:true})
    reviewCardProjects?: ReviewCardProjectCreateNestedManyWithoutUserInput;

    @Field(() => ReviewCardPremiumRequestCreateNestedManyWithoutUserInput, {nullable:true})
    reviewCardPremiumRequests?: ReviewCardPremiumRequestCreateNestedManyWithoutUserInput;

    @Field(() => BucketGoalCreateNestedManyWithoutUserInput, {nullable:true})
    bucketGoals?: BucketGoalCreateNestedManyWithoutUserInput;

    @Field(() => BucketShareCreateNestedManyWithoutUserInput, {nullable:true})
    bucketShares?: BucketShareCreateNestedManyWithoutUserInput;

    @Field(() => BucketVisionBoardCreateNestedManyWithoutUserInput, {nullable:true})
    bucketVisionBoards?: BucketVisionBoardCreateNestedManyWithoutUserInput;

    @Field(() => DefinedInternalNoteCreateNestedManyWithoutAuthorInput, {nullable:true})
    definedInternalNotes?: DefinedInternalNoteCreateNestedManyWithoutAuthorInput;

    @Field(() => DefinedInvoiceCreateNestedManyWithoutCreatedByInput, {nullable:true})
    @Type(() => DefinedInvoiceCreateNestedManyWithoutCreatedByInput)
    definedInvoicesCreated?: DefinedInvoiceCreateNestedManyWithoutCreatedByInput;

    @Field(() => DefinedProposalCreateNestedManyWithoutCreatedByInput, {nullable:true})
    @Type(() => DefinedProposalCreateNestedManyWithoutCreatedByInput)
    definedProposalsCreated?: DefinedProposalCreateNestedManyWithoutCreatedByInput;

    @Field(() => DefinedOrganizationMemberCreateNestedManyWithoutUserInput, {nullable:true})
    definedOrganizationMemberships?: DefinedOrganizationMemberCreateNestedManyWithoutUserInput;

    @Field(() => DefinedOrganizationBlogPostCreateNestedManyWithoutCreatedByInput, {nullable:true})
    definedOrganizationBlogPostsCreated?: DefinedOrganizationBlogPostCreateNestedManyWithoutCreatedByInput;

    @Field(() => DefinedOrganizationGalleryPostCreateNestedManyWithoutCreatedByInput, {nullable:true})
    definedGalleryPostsCreated?: DefinedOrganizationGalleryPostCreateNestedManyWithoutCreatedByInput;

    @Field(() => DefinedAcademyCourseCreateNestedManyWithoutCreatedByInput, {nullable:true})
    definedAcademyCoursesCreated?: DefinedAcademyCourseCreateNestedManyWithoutCreatedByInput;

    @Field(() => DefinedAcademyResourceCreateNestedManyWithoutCreatedByInput, {nullable:true})
    definedAcademyResourcesCreated?: DefinedAcademyResourceCreateNestedManyWithoutCreatedByInput;

    @Field(() => DefinedAcademyShortLinkCreateNestedManyWithoutCreatedByInput, {nullable:true})
    definedAcademyShortLinksCreated?: DefinedAcademyShortLinkCreateNestedManyWithoutCreatedByInput;

    @Field(() => DefinedAcademyEnrollmentCreateNestedManyWithoutUserInput, {nullable:true})
    definedAcademyEnrollments?: DefinedAcademyEnrollmentCreateNestedManyWithoutUserInput;

    @Field(() => DefinedAcademyLessonProgressCreateNestedManyWithoutUserInput, {nullable:true})
    definedAcademyLessonProgress?: DefinedAcademyLessonProgressCreateNestedManyWithoutUserInput;

    @Field(() => DefinedAcademyReferralCreateNestedManyWithoutReferrerUserInput, {nullable:true})
    definedAcademyReferralsAsReferrer?: DefinedAcademyReferralCreateNestedManyWithoutReferrerUserInput;

    @Field(() => DefinedAcademyReferralCreateNestedManyWithoutReferredUserInput, {nullable:true})
    definedAcademyReferralsAsReferred?: DefinedAcademyReferralCreateNestedManyWithoutReferredUserInput;

    @Field(() => DefinedAcademyUserCareerProfileCreateNestedManyWithoutUserInput, {nullable:true})
    definedAcademyCareerProfiles?: DefinedAcademyUserCareerProfileCreateNestedManyWithoutUserInput;

    @Field(() => CspScheduleUnitMemberCreateNestedManyWithoutUserInput, {nullable:true})
    cspScheduleUnitMemberships?: CspScheduleUnitMemberCreateNestedManyWithoutUserInput;

    @Field(() => CspScheduleRevisionCreateNestedManyWithoutCreatedByInput, {nullable:true})
    cspScheduleRevisionsAuthored?: CspScheduleRevisionCreateNestedManyWithoutCreatedByInput;

    @Field(() => CspScheduleAuditEventCreateNestedManyWithoutActorInput, {nullable:true})
    cspScheduleAuditEvents?: CspScheduleAuditEventCreateNestedManyWithoutActorInput;

    @Field(() => CspFacilityMemberCreateNestedManyWithoutUserInput, {nullable:true})
    cspFacilityMemberships?: CspFacilityMemberCreateNestedManyWithoutUserInput;

    @Field(() => CspHousingAssignmentCreateNestedManyWithoutVerifiedByInput, {nullable:true})
    cspHousingAssignmentsVerified?: CspHousingAssignmentCreateNestedManyWithoutVerifiedByInput;

    @Field(() => CspDeescalationRequestCreateNestedManyWithoutRequestedByInput, {nullable:true})
    cspDeescalationRequestsCreated?: CspDeescalationRequestCreateNestedManyWithoutRequestedByInput;

    @Field(() => CspDeescalationRequestEventCreateNestedManyWithoutActorInput, {nullable:true})
    cspDeescalationEvents?: CspDeescalationRequestEventCreateNestedManyWithoutActorInput;

    @Field(() => CspShiftHandoffCreateNestedManyWithoutAcknowledgedByInput, {nullable:true})
    cspShiftHandoffsAcknowledged?: CspShiftHandoffCreateNestedManyWithoutAcknowledgedByInput;

    @Field(() => CspOperationsAuditEventCreateNestedManyWithoutActorInput, {nullable:true})
    cspOperationsAuditEvents?: CspOperationsAuditEventCreateNestedManyWithoutActorInput;

    @Field(() => CspPorterAssignmentCreateNestedManyWithoutAssignedByInput, {nullable:true})
    cspPorterAssignmentsAssigned?: CspPorterAssignmentCreateNestedManyWithoutAssignedByInput;

    @Field(() => CspPorterAssignmentCreateNestedManyWithoutEndedByInput, {nullable:true})
    cspPorterAssignmentsEnded?: CspPorterAssignmentCreateNestedManyWithoutEndedByInput;

    @Field(() => CspPorterAssignmentEventCreateNestedManyWithoutActorInput, {nullable:true})
    cspPorterAssignmentEvents?: CspPorterAssignmentEventCreateNestedManyWithoutActorInput;

    @Field(() => CspPorterCalendarExceptionCreateNestedManyWithoutCreatedByInput, {nullable:true})
    cspPorterCalendarExceptions?: CspPorterCalendarExceptionCreateNestedManyWithoutCreatedByInput;

    @Field(() => BillingCustomerCreateNestedOneWithoutUserInput, {nullable:true})
    billingCustomer?: BillingCustomerCreateNestedOneWithoutUserInput;

    @Field(() => BillingSubscriptionCreateNestedManyWithoutUserInput, {nullable:true})
    billingSubscriptions?: BillingSubscriptionCreateNestedManyWithoutUserInput;

    @Field(() => PomodoroTaskCreateNestedManyWithoutUserInput, {nullable:true})
    pomodoroTasks?: PomodoroTaskCreateNestedManyWithoutUserInput;

    @Field(() => PomodoroSessionCreateNestedManyWithoutUserInput, {nullable:true})
    pomodoroSessions?: PomodoroSessionCreateNestedManyWithoutUserInput;

    @Field(() => PomodoroUserSettingsCreateNestedOneWithoutUserInput, {nullable:true})
    pomodoroSettings?: PomodoroUserSettingsCreateNestedOneWithoutUserInput;
}
