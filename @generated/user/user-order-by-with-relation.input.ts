import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { StorageMemberOrderByRelationAggregateInput } from '../storage-member/storage-member-order-by-relation-aggregate.input';
import { LogOrderByRelationAggregateInput } from '../log/log-order-by-relation-aggregate.input';
import { DiscartItemOrderByRelationAggregateInput } from '../discart-item/discart-item-order-by-relation-aggregate.input';
import { CommentOrderByRelationAggregateInput } from '../comment/comment-order-by-relation-aggregate.input';
import { RatingOrderByRelationAggregateInput } from '../rating/rating-order-by-relation-aggregate.input';
import { UserAppAccessOrderByRelationAggregateInput } from '../user-app-access/user-app-access-order-by-relation-aggregate.input';
import { FeedbackOrderByRelationAggregateInput } from '../feedback/feedback-order-by-relation-aggregate.input';
import { HomeOpsHouseholdOrderByRelationAggregateInput } from '../home-ops-household/home-ops-household-order-by-relation-aggregate.input';
import { HomeOpsHouseholdMemberOrderByRelationAggregateInput } from '../home-ops-household-member/home-ops-household-member-order-by-relation-aggregate.input';
import { HomeOpsTaskTemplateOrderByRelationAggregateInput } from '../home-ops-task-template/home-ops-task-template-order-by-relation-aggregate.input';
import { HomeOpsTaskInstanceOrderByRelationAggregateInput } from '../home-ops-task-instance/home-ops-task-instance-order-by-relation-aggregate.input';
import { HomeOpsWorkloadLedgerOrderByRelationAggregateInput } from '../home-ops-workload-ledger/home-ops-workload-ledger-order-by-relation-aggregate.input';
import { FeedProfileOrderByWithRelationInput } from '../feed-profile/feed-profile-order-by-with-relation.input';
import { FeedItemStateOrderByRelationAggregateInput } from '../feed-item-state/feed-item-state-order-by-relation-aggregate.input';
import { FeedEventOrderByRelationAggregateInput } from '../feed-event/feed-event-order-by-relation-aggregate.input';
import { FeedSourceNudgeOrderByRelationAggregateInput } from '../feed-source-nudge/feed-source-nudge-order-by-relation-aggregate.input';
import { FeedSourcePreferenceOrderByRelationAggregateInput } from '../feed-source-preference/feed-source-preference-order-by-relation-aggregate.input';
import { PortfolioOrderByRelationAggregateInput } from '../portfolio/portfolio-order-by-relation-aggregate.input';
import { Type } from 'class-transformer';
import { CashflowCategoryOrderByRelationAggregateInput } from '../cashflow-category/cashflow-category-order-by-relation-aggregate.input';
import { CashflowEntryOrderByRelationAggregateInput } from '../cashflow-entry/cashflow-entry-order-by-relation-aggregate.input';
import { RecurringCashflowOrderByRelationAggregateInput } from '../recurring-cashflow/recurring-cashflow-order-by-relation-aggregate.input';
import { ReviewCardBusinessOrderByRelationAggregateInput } from '../review-card-business/review-card-business-order-by-relation-aggregate.input';
import { ReviewCardProjectOrderByRelationAggregateInput } from '../review-card-project/review-card-project-order-by-relation-aggregate.input';
import { ReviewCardPremiumRequestOrderByRelationAggregateInput } from '../review-card-premium-request/review-card-premium-request-order-by-relation-aggregate.input';
import { BucketGoalOrderByRelationAggregateInput } from '../bucket-goal/bucket-goal-order-by-relation-aggregate.input';
import { BucketShareOrderByRelationAggregateInput } from '../bucket-share/bucket-share-order-by-relation-aggregate.input';
import { BucketVisionBoardOrderByRelationAggregateInput } from '../bucket-vision-board/bucket-vision-board-order-by-relation-aggregate.input';
import { DefinedInternalNoteOrderByRelationAggregateInput } from '../defined-internal-note/defined-internal-note-order-by-relation-aggregate.input';
import { DefinedInvoiceOrderByRelationAggregateInput } from '../defined-invoice/defined-invoice-order-by-relation-aggregate.input';
import { DefinedProposalOrderByRelationAggregateInput } from '../defined-proposal/defined-proposal-order-by-relation-aggregate.input';
import { DefinedOrganizationMemberOrderByRelationAggregateInput } from '../defined-organization-member/defined-organization-member-order-by-relation-aggregate.input';
import { DefinedOrganizationBlogPostOrderByRelationAggregateInput } from '../defined-organization-blog-post/defined-organization-blog-post-order-by-relation-aggregate.input';
import { DefinedOrganizationGalleryPostOrderByRelationAggregateInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-order-by-relation-aggregate.input';
import { DefinedAcademyCourseOrderByRelationAggregateInput } from '../defined-academy-course/defined-academy-course-order-by-relation-aggregate.input';
import { DefinedAcademyResourceOrderByRelationAggregateInput } from '../defined-academy-resource/defined-academy-resource-order-by-relation-aggregate.input';
import { DefinedAcademyShortLinkOrderByRelationAggregateInput } from '../defined-academy-short-link/defined-academy-short-link-order-by-relation-aggregate.input';
import { DefinedAcademyEnrollmentOrderByRelationAggregateInput } from '../defined-academy-enrollment/defined-academy-enrollment-order-by-relation-aggregate.input';
import { DefinedAcademyLessonProgressOrderByRelationAggregateInput } from '../defined-academy-lesson-progress/defined-academy-lesson-progress-order-by-relation-aggregate.input';
import { DefinedAcademyReferralOrderByRelationAggregateInput } from '../defined-academy-referral/defined-academy-referral-order-by-relation-aggregate.input';
import { DefinedAcademyUserCareerProfileOrderByRelationAggregateInput } from '../defined-academy-user-career-profile/defined-academy-user-career-profile-order-by-relation-aggregate.input';
import { CspScheduleUnitMemberOrderByRelationAggregateInput } from '../csp-schedule-unit-member/csp-schedule-unit-member-order-by-relation-aggregate.input';
import { CspScheduleRevisionOrderByRelationAggregateInput } from '../csp-schedule-revision/csp-schedule-revision-order-by-relation-aggregate.input';
import { CspScheduleAuditEventOrderByRelationAggregateInput } from '../csp-schedule-audit-event/csp-schedule-audit-event-order-by-relation-aggregate.input';
import { CspFacilityMemberOrderByRelationAggregateInput } from '../csp-facility-member/csp-facility-member-order-by-relation-aggregate.input';
import { CspHousingAssignmentOrderByRelationAggregateInput } from '../csp-housing-assignment/csp-housing-assignment-order-by-relation-aggregate.input';
import { CspDeescalationRequestOrderByRelationAggregateInput } from '../csp-deescalation-request/csp-deescalation-request-order-by-relation-aggregate.input';
import { CspDeescalationRequestEventOrderByRelationAggregateInput } from '../csp-deescalation-request-event/csp-deescalation-request-event-order-by-relation-aggregate.input';
import { CspShiftHandoffOrderByRelationAggregateInput } from '../csp-shift-handoff/csp-shift-handoff-order-by-relation-aggregate.input';
import { CspOperationsAuditEventOrderByRelationAggregateInput } from '../csp-operations-audit-event/csp-operations-audit-event-order-by-relation-aggregate.input';
import { CspPorterAssignmentOrderByRelationAggregateInput } from '../csp-porter-assignment/csp-porter-assignment-order-by-relation-aggregate.input';
import { CspPorterAssignmentEventOrderByRelationAggregateInput } from '../csp-porter-assignment-event/csp-porter-assignment-event-order-by-relation-aggregate.input';
import { CspPorterCalendarExceptionOrderByRelationAggregateInput } from '../csp-porter-calendar-exception/csp-porter-calendar-exception-order-by-relation-aggregate.input';
import { BillingCustomerOrderByWithRelationInput } from '../billing-customer/billing-customer-order-by-with-relation.input';
import { BillingSubscriptionOrderByRelationAggregateInput } from '../billing-subscription/billing-subscription-order-by-relation-aggregate.input';
import { PomodoroTaskOrderByRelationAggregateInput } from '../pomodoro-task/pomodoro-task-order-by-relation-aggregate.input';
import { PomodoroSessionOrderByRelationAggregateInput } from '../pomodoro-session/pomodoro-session-order-by-relation-aggregate.input';
import { PomodoroUserSettingsOrderByWithRelationInput } from '../pomodoro-user-settings/pomodoro-user-settings-order-by-with-relation.input';

@InputType()
export class UserOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    email?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    password?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    firstName?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    lastName?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    nickname?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    public?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    role?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    emailVerified?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    verificationTokenHash?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    verificationTokenExpiresAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    profilePicture?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    about?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    contactPhone?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    isPremium?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    subscriptionId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    expiresAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    willExpireAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    apartment?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    isApprovedResident?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    isAdmin?: keyof typeof SortOrder;

    @Field(() => StorageMemberOrderByRelationAggregateInput, {nullable:true})
    storageMemberships?: StorageMemberOrderByRelationAggregateInput;

    @Field(() => LogOrderByRelationAggregateInput, {nullable:true})
    logs?: LogOrderByRelationAggregateInput;

    @Field(() => DiscartItemOrderByRelationAggregateInput, {nullable:true})
    discartItems?: DiscartItemOrderByRelationAggregateInput;

    @Field(() => CommentOrderByRelationAggregateInput, {nullable:true})
    comments?: CommentOrderByRelationAggregateInput;

    @Field(() => RatingOrderByRelationAggregateInput, {nullable:true})
    ratingsAsSeller?: RatingOrderByRelationAggregateInput;

    @Field(() => RatingOrderByRelationAggregateInput, {nullable:true})
    ratingsAsBuyer?: RatingOrderByRelationAggregateInput;

    @Field(() => UserAppAccessOrderByRelationAggregateInput, {nullable:true})
    apps?: UserAppAccessOrderByRelationAggregateInput;

    @Field(() => FeedbackOrderByRelationAggregateInput, {nullable:true})
    feedbacks?: FeedbackOrderByRelationAggregateInput;

    @Field(() => HomeOpsHouseholdOrderByRelationAggregateInput, {nullable:true})
    homeOpsHouseholdsOwned?: HomeOpsHouseholdOrderByRelationAggregateInput;

    @Field(() => HomeOpsHouseholdMemberOrderByRelationAggregateInput, {nullable:true})
    homeOpsHouseholdMemberships?: HomeOpsHouseholdMemberOrderByRelationAggregateInput;

    @Field(() => HomeOpsTaskTemplateOrderByRelationAggregateInput, {nullable:true})
    homeOpsTaskTemplatesCreated?: HomeOpsTaskTemplateOrderByRelationAggregateInput;

    @Field(() => HomeOpsTaskTemplateOrderByRelationAggregateInput, {nullable:true})
    homeOpsTaskTemplatesAssigned?: HomeOpsTaskTemplateOrderByRelationAggregateInput;

    @Field(() => HomeOpsTaskInstanceOrderByRelationAggregateInput, {nullable:true})
    homeOpsTaskInstancesAssigned?: HomeOpsTaskInstanceOrderByRelationAggregateInput;

    @Field(() => HomeOpsTaskInstanceOrderByRelationAggregateInput, {nullable:true})
    homeOpsTaskInstancesCompleted?: HomeOpsTaskInstanceOrderByRelationAggregateInput;

    @Field(() => HomeOpsWorkloadLedgerOrderByRelationAggregateInput, {nullable:true})
    homeOpsWorkloadLedgers?: HomeOpsWorkloadLedgerOrderByRelationAggregateInput;

    @Field(() => FeedProfileOrderByWithRelationInput, {nullable:true})
    feedProfile?: FeedProfileOrderByWithRelationInput;

    @Field(() => FeedItemStateOrderByRelationAggregateInput, {nullable:true})
    feedItemStates?: FeedItemStateOrderByRelationAggregateInput;

    @Field(() => FeedEventOrderByRelationAggregateInput, {nullable:true})
    feedEvents?: FeedEventOrderByRelationAggregateInput;

    @Field(() => FeedSourceNudgeOrderByRelationAggregateInput, {nullable:true})
    feedSourceNudges?: FeedSourceNudgeOrderByRelationAggregateInput;

    @Field(() => FeedSourcePreferenceOrderByRelationAggregateInput, {nullable:true})
    feedSourcePreferences?: FeedSourcePreferenceOrderByRelationAggregateInput;

    @Field(() => PortfolioOrderByRelationAggregateInput, {nullable:true})
    @Type(() => PortfolioOrderByRelationAggregateInput)
    portfolios?: PortfolioOrderByRelationAggregateInput;

    @Field(() => CashflowCategoryOrderByRelationAggregateInput, {nullable:true})
    @Type(() => CashflowCategoryOrderByRelationAggregateInput)
    cashflowCategories?: CashflowCategoryOrderByRelationAggregateInput;

    @Field(() => CashflowEntryOrderByRelationAggregateInput, {nullable:true})
    @Type(() => CashflowEntryOrderByRelationAggregateInput)
    cashflowEntries?: CashflowEntryOrderByRelationAggregateInput;

    @Field(() => RecurringCashflowOrderByRelationAggregateInput, {nullable:true})
    @Type(() => RecurringCashflowOrderByRelationAggregateInput)
    recurringCashflows?: RecurringCashflowOrderByRelationAggregateInput;

    @Field(() => ReviewCardBusinessOrderByRelationAggregateInput, {nullable:true})
    reviewCardBusinesses?: ReviewCardBusinessOrderByRelationAggregateInput;

    @Field(() => ReviewCardProjectOrderByRelationAggregateInput, {nullable:true})
    reviewCardProjects?: ReviewCardProjectOrderByRelationAggregateInput;

    @Field(() => ReviewCardPremiumRequestOrderByRelationAggregateInput, {nullable:true})
    reviewCardPremiumRequests?: ReviewCardPremiumRequestOrderByRelationAggregateInput;

    @Field(() => BucketGoalOrderByRelationAggregateInput, {nullable:true})
    bucketGoals?: BucketGoalOrderByRelationAggregateInput;

    @Field(() => BucketShareOrderByRelationAggregateInput, {nullable:true})
    bucketShares?: BucketShareOrderByRelationAggregateInput;

    @Field(() => BucketVisionBoardOrderByRelationAggregateInput, {nullable:true})
    bucketVisionBoards?: BucketVisionBoardOrderByRelationAggregateInput;

    @Field(() => DefinedInternalNoteOrderByRelationAggregateInput, {nullable:true})
    definedInternalNotes?: DefinedInternalNoteOrderByRelationAggregateInput;

    @Field(() => DefinedInvoiceOrderByRelationAggregateInput, {nullable:true})
    @Type(() => DefinedInvoiceOrderByRelationAggregateInput)
    definedInvoicesCreated?: DefinedInvoiceOrderByRelationAggregateInput;

    @Field(() => DefinedProposalOrderByRelationAggregateInput, {nullable:true})
    @Type(() => DefinedProposalOrderByRelationAggregateInput)
    definedProposalsCreated?: DefinedProposalOrderByRelationAggregateInput;

    @Field(() => DefinedOrganizationMemberOrderByRelationAggregateInput, {nullable:true})
    definedOrganizationMemberships?: DefinedOrganizationMemberOrderByRelationAggregateInput;

    @Field(() => DefinedOrganizationBlogPostOrderByRelationAggregateInput, {nullable:true})
    definedOrganizationBlogPostsCreated?: DefinedOrganizationBlogPostOrderByRelationAggregateInput;

    @Field(() => DefinedOrganizationGalleryPostOrderByRelationAggregateInput, {nullable:true})
    definedGalleryPostsCreated?: DefinedOrganizationGalleryPostOrderByRelationAggregateInput;

    @Field(() => DefinedAcademyCourseOrderByRelationAggregateInput, {nullable:true})
    definedAcademyCoursesCreated?: DefinedAcademyCourseOrderByRelationAggregateInput;

    @Field(() => DefinedAcademyResourceOrderByRelationAggregateInput, {nullable:true})
    definedAcademyResourcesCreated?: DefinedAcademyResourceOrderByRelationAggregateInput;

    @Field(() => DefinedAcademyShortLinkOrderByRelationAggregateInput, {nullable:true})
    definedAcademyShortLinksCreated?: DefinedAcademyShortLinkOrderByRelationAggregateInput;

    @Field(() => DefinedAcademyEnrollmentOrderByRelationAggregateInput, {nullable:true})
    definedAcademyEnrollments?: DefinedAcademyEnrollmentOrderByRelationAggregateInput;

    @Field(() => DefinedAcademyLessonProgressOrderByRelationAggregateInput, {nullable:true})
    definedAcademyLessonProgress?: DefinedAcademyLessonProgressOrderByRelationAggregateInput;

    @Field(() => DefinedAcademyReferralOrderByRelationAggregateInput, {nullable:true})
    definedAcademyReferralsAsReferrer?: DefinedAcademyReferralOrderByRelationAggregateInput;

    @Field(() => DefinedAcademyReferralOrderByRelationAggregateInput, {nullable:true})
    definedAcademyReferralsAsReferred?: DefinedAcademyReferralOrderByRelationAggregateInput;

    @Field(() => DefinedAcademyUserCareerProfileOrderByRelationAggregateInput, {nullable:true})
    definedAcademyCareerProfiles?: DefinedAcademyUserCareerProfileOrderByRelationAggregateInput;

    @Field(() => CspScheduleUnitMemberOrderByRelationAggregateInput, {nullable:true})
    cspScheduleUnitMemberships?: CspScheduleUnitMemberOrderByRelationAggregateInput;

    @Field(() => CspScheduleRevisionOrderByRelationAggregateInput, {nullable:true})
    cspScheduleRevisionsAuthored?: CspScheduleRevisionOrderByRelationAggregateInput;

    @Field(() => CspScheduleAuditEventOrderByRelationAggregateInput, {nullable:true})
    cspScheduleAuditEvents?: CspScheduleAuditEventOrderByRelationAggregateInput;

    @Field(() => CspFacilityMemberOrderByRelationAggregateInput, {nullable:true})
    cspFacilityMemberships?: CspFacilityMemberOrderByRelationAggregateInput;

    @Field(() => CspHousingAssignmentOrderByRelationAggregateInput, {nullable:true})
    cspHousingAssignmentsVerified?: CspHousingAssignmentOrderByRelationAggregateInput;

    @Field(() => CspDeescalationRequestOrderByRelationAggregateInput, {nullable:true})
    cspDeescalationRequestsCreated?: CspDeescalationRequestOrderByRelationAggregateInput;

    @Field(() => CspDeescalationRequestEventOrderByRelationAggregateInput, {nullable:true})
    cspDeescalationEvents?: CspDeescalationRequestEventOrderByRelationAggregateInput;

    @Field(() => CspShiftHandoffOrderByRelationAggregateInput, {nullable:true})
    cspShiftHandoffsAcknowledged?: CspShiftHandoffOrderByRelationAggregateInput;

    @Field(() => CspOperationsAuditEventOrderByRelationAggregateInput, {nullable:true})
    cspOperationsAuditEvents?: CspOperationsAuditEventOrderByRelationAggregateInput;

    @Field(() => CspPorterAssignmentOrderByRelationAggregateInput, {nullable:true})
    cspPorterAssignmentsAssigned?: CspPorterAssignmentOrderByRelationAggregateInput;

    @Field(() => CspPorterAssignmentOrderByRelationAggregateInput, {nullable:true})
    cspPorterAssignmentsEnded?: CspPorterAssignmentOrderByRelationAggregateInput;

    @Field(() => CspPorterAssignmentEventOrderByRelationAggregateInput, {nullable:true})
    cspPorterAssignmentEvents?: CspPorterAssignmentEventOrderByRelationAggregateInput;

    @Field(() => CspPorterCalendarExceptionOrderByRelationAggregateInput, {nullable:true})
    cspPorterCalendarExceptions?: CspPorterCalendarExceptionOrderByRelationAggregateInput;

    @Field(() => BillingCustomerOrderByWithRelationInput, {nullable:true})
    billingCustomer?: BillingCustomerOrderByWithRelationInput;

    @Field(() => BillingSubscriptionOrderByRelationAggregateInput, {nullable:true})
    billingSubscriptions?: BillingSubscriptionOrderByRelationAggregateInput;

    @Field(() => PomodoroTaskOrderByRelationAggregateInput, {nullable:true})
    pomodoroTasks?: PomodoroTaskOrderByRelationAggregateInput;

    @Field(() => PomodoroSessionOrderByRelationAggregateInput, {nullable:true})
    pomodoroSessions?: PomodoroSessionOrderByRelationAggregateInput;

    @Field(() => PomodoroUserSettingsOrderByWithRelationInput, {nullable:true})
    pomodoroSettings?: PomodoroUserSettingsOrderByWithRelationInput;
}
