import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Role } from '../prisma/role.enum';
import { StorageMemberUncheckedCreateNestedManyWithoutUserInput } from '../storage-member/storage-member-unchecked-create-nested-many-without-user.input';
import { LogUncheckedCreateNestedManyWithoutUserInput } from '../log/log-unchecked-create-nested-many-without-user.input';
import { DiscartItemUncheckedCreateNestedManyWithoutCreatedByInput } from '../discart-item/discart-item-unchecked-create-nested-many-without-created-by.input';
import { CommentUncheckedCreateNestedManyWithoutUserInput } from '../comment/comment-unchecked-create-nested-many-without-user.input';
import { RatingUncheckedCreateNestedManyWithoutSellerInput } from '../rating/rating-unchecked-create-nested-many-without-seller.input';
import { RatingUncheckedCreateNestedManyWithoutBuyerInput } from '../rating/rating-unchecked-create-nested-many-without-buyer.input';
import { UserAppAccessUncheckedCreateNestedManyWithoutUserInput } from '../user-app-access/user-app-access-unchecked-create-nested-many-without-user.input';
import { FeedbackUncheckedCreateNestedManyWithoutUserInput } from '../feedback/feedback-unchecked-create-nested-many-without-user.input';
import { HomeOpsHouseholdUncheckedCreateNestedManyWithoutOwnerInput } from '../home-ops-household/home-ops-household-unchecked-create-nested-many-without-owner.input';
import { HomeOpsHouseholdMemberUncheckedCreateNestedManyWithoutUserInput } from '../home-ops-household-member/home-ops-household-member-unchecked-create-nested-many-without-user.input';
import { HomeOpsTaskTemplateUncheckedCreateNestedManyWithoutCreatedByInput } from '../home-ops-task-template/home-ops-task-template-unchecked-create-nested-many-without-created-by.input';
import { HomeOpsTaskTemplateUncheckedCreateNestedManyWithoutFixedAssigneeInput } from '../home-ops-task-template/home-ops-task-template-unchecked-create-nested-many-without-fixed-assignee.input';
import { HomeOpsTaskInstanceUncheckedCreateNestedManyWithoutAssigneeInput } from '../home-ops-task-instance/home-ops-task-instance-unchecked-create-nested-many-without-assignee.input';
import { HomeOpsTaskInstanceUncheckedCreateNestedManyWithoutCompletedByInput } from '../home-ops-task-instance/home-ops-task-instance-unchecked-create-nested-many-without-completed-by.input';
import { HomeOpsWorkloadLedgerUncheckedCreateNestedManyWithoutUserInput } from '../home-ops-workload-ledger/home-ops-workload-ledger-unchecked-create-nested-many-without-user.input';
import { FeedProfileUncheckedCreateNestedOneWithoutUserInput } from '../feed-profile/feed-profile-unchecked-create-nested-one-without-user.input';
import { FeedItemStateUncheckedCreateNestedManyWithoutUserInput } from '../feed-item-state/feed-item-state-unchecked-create-nested-many-without-user.input';
import { FeedEventUncheckedCreateNestedManyWithoutUserInput } from '../feed-event/feed-event-unchecked-create-nested-many-without-user.input';
import { FeedSourceNudgeUncheckedCreateNestedManyWithoutUserInput } from '../feed-source-nudge/feed-source-nudge-unchecked-create-nested-many-without-user.input';
import { FeedSourcePreferenceUncheckedCreateNestedManyWithoutUserInput } from '../feed-source-preference/feed-source-preference-unchecked-create-nested-many-without-user.input';
import { PortfolioUncheckedCreateNestedManyWithoutUserInput } from '../portfolio/portfolio-unchecked-create-nested-many-without-user.input';
import { Type } from 'class-transformer';
import { CashflowCategoryUncheckedCreateNestedManyWithoutUserInput } from '../cashflow-category/cashflow-category-unchecked-create-nested-many-without-user.input';
import { CashflowEntryUncheckedCreateNestedManyWithoutUserInput } from '../cashflow-entry/cashflow-entry-unchecked-create-nested-many-without-user.input';
import { RecurringCashflowUncheckedCreateNestedManyWithoutUserInput } from '../recurring-cashflow/recurring-cashflow-unchecked-create-nested-many-without-user.input';
import { ReviewCardBusinessUncheckedCreateNestedManyWithoutUserInput } from '../review-card-business/review-card-business-unchecked-create-nested-many-without-user.input';
import { ReviewCardProjectUncheckedCreateNestedManyWithoutUserInput } from '../review-card-project/review-card-project-unchecked-create-nested-many-without-user.input';
import { ReviewCardPremiumRequestUncheckedCreateNestedManyWithoutUserInput } from '../review-card-premium-request/review-card-premium-request-unchecked-create-nested-many-without-user.input';
import { BucketGoalUncheckedCreateNestedManyWithoutUserInput } from '../bucket-goal/bucket-goal-unchecked-create-nested-many-without-user.input';
import { BucketShareUncheckedCreateNestedManyWithoutUserInput } from '../bucket-share/bucket-share-unchecked-create-nested-many-without-user.input';
import { BucketVisionBoardUncheckedCreateNestedManyWithoutUserInput } from '../bucket-vision-board/bucket-vision-board-unchecked-create-nested-many-without-user.input';
import { DefinedInternalNoteUncheckedCreateNestedManyWithoutAuthorInput } from '../defined-internal-note/defined-internal-note-unchecked-create-nested-many-without-author.input';
import { DefinedInvoiceUncheckedCreateNestedManyWithoutCreatedByInput } from '../defined-invoice/defined-invoice-unchecked-create-nested-many-without-created-by.input';
import { DefinedProposalUncheckedCreateNestedManyWithoutCreatedByInput } from '../defined-proposal/defined-proposal-unchecked-create-nested-many-without-created-by.input';
import { DefinedOrganizationMemberUncheckedCreateNestedManyWithoutUserInput } from '../defined-organization-member/defined-organization-member-unchecked-create-nested-many-without-user.input';
import { DefinedOrganizationBlogPostUncheckedCreateNestedManyWithoutCreatedByInput } from '../defined-organization-blog-post/defined-organization-blog-post-unchecked-create-nested-many-without-created-by.input';
import { DefinedOrganizationGalleryPostUncheckedCreateNestedManyWithoutCreatedByInput } from '../defined-organization-gallery-post/defined-organization-gallery-post-unchecked-create-nested-many-without-created-by.input';
import { DefinedAcademyCourseUncheckedCreateNestedManyWithoutCreatedByInput } from '../defined-academy-course/defined-academy-course-unchecked-create-nested-many-without-created-by.input';
import { DefinedAcademyResourceUncheckedCreateNestedManyWithoutCreatedByInput } from '../defined-academy-resource/defined-academy-resource-unchecked-create-nested-many-without-created-by.input';
import { DefinedAcademyShortLinkUncheckedCreateNestedManyWithoutCreatedByInput } from '../defined-academy-short-link/defined-academy-short-link-unchecked-create-nested-many-without-created-by.input';
import { DefinedAcademyEnrollmentUncheckedCreateNestedManyWithoutUserInput } from '../defined-academy-enrollment/defined-academy-enrollment-unchecked-create-nested-many-without-user.input';
import { DefinedAcademyLessonProgressUncheckedCreateNestedManyWithoutUserInput } from '../defined-academy-lesson-progress/defined-academy-lesson-progress-unchecked-create-nested-many-without-user.input';
import { DefinedAcademyReferralUncheckedCreateNestedManyWithoutReferrerUserInput } from '../defined-academy-referral/defined-academy-referral-unchecked-create-nested-many-without-referrer-user.input';
import { DefinedAcademyReferralUncheckedCreateNestedManyWithoutReferredUserInput } from '../defined-academy-referral/defined-academy-referral-unchecked-create-nested-many-without-referred-user.input';
import { DefinedAcademyUserCareerProfileUncheckedCreateNestedManyWithoutUserInput } from '../defined-academy-user-career-profile/defined-academy-user-career-profile-unchecked-create-nested-many-without-user.input';
import { CspScheduleUnitMemberUncheckedCreateNestedManyWithoutUserInput } from '../csp-schedule-unit-member/csp-schedule-unit-member-unchecked-create-nested-many-without-user.input';
import { CspScheduleRevisionUncheckedCreateNestedManyWithoutCreatedByInput } from '../csp-schedule-revision/csp-schedule-revision-unchecked-create-nested-many-without-created-by.input';
import { CspScheduleAuditEventUncheckedCreateNestedManyWithoutActorInput } from '../csp-schedule-audit-event/csp-schedule-audit-event-unchecked-create-nested-many-without-actor.input';
import { CspFacilityMemberUncheckedCreateNestedManyWithoutUserInput } from '../csp-facility-member/csp-facility-member-unchecked-create-nested-many-without-user.input';
import { CspHousingAssignmentUncheckedCreateNestedManyWithoutVerifiedByInput } from '../csp-housing-assignment/csp-housing-assignment-unchecked-create-nested-many-without-verified-by.input';
import { CspDeescalationRequestUncheckedCreateNestedManyWithoutRequestedByInput } from '../csp-deescalation-request/csp-deescalation-request-unchecked-create-nested-many-without-requested-by.input';
import { CspDeescalationRequestEventUncheckedCreateNestedManyWithoutActorInput } from '../csp-deescalation-request-event/csp-deescalation-request-event-unchecked-create-nested-many-without-actor.input';
import { CspShiftHandoffUncheckedCreateNestedManyWithoutAcknowledgedByInput } from '../csp-shift-handoff/csp-shift-handoff-unchecked-create-nested-many-without-acknowledged-by.input';
import { CspOperationsAuditEventUncheckedCreateNestedManyWithoutActorInput } from '../csp-operations-audit-event/csp-operations-audit-event-unchecked-create-nested-many-without-actor.input';
import { CspPorterAssignmentUncheckedCreateNestedManyWithoutAssignedByInput } from '../csp-porter-assignment/csp-porter-assignment-unchecked-create-nested-many-without-assigned-by.input';
import { CspPorterAssignmentUncheckedCreateNestedManyWithoutEndedByInput } from '../csp-porter-assignment/csp-porter-assignment-unchecked-create-nested-many-without-ended-by.input';
import { CspPorterAssignmentEventUncheckedCreateNestedManyWithoutActorInput } from '../csp-porter-assignment-event/csp-porter-assignment-event-unchecked-create-nested-many-without-actor.input';
import { CspPorterCalendarExceptionUncheckedCreateNestedManyWithoutCreatedByInput } from '../csp-porter-calendar-exception/csp-porter-calendar-exception-unchecked-create-nested-many-without-created-by.input';
import { BillingCustomerUncheckedCreateNestedOneWithoutUserInput } from '../billing-customer/billing-customer-unchecked-create-nested-one-without-user.input';
import { BillingSubscriptionUncheckedCreateNestedManyWithoutUserInput } from '../billing-subscription/billing-subscription-unchecked-create-nested-many-without-user.input';
import { PomodoroTaskUncheckedCreateNestedManyWithoutUserInput } from '../pomodoro-task/pomodoro-task-unchecked-create-nested-many-without-user.input';
import { PomodoroSessionUncheckedCreateNestedManyWithoutUserInput } from '../pomodoro-session/pomodoro-session-unchecked-create-nested-many-without-user.input';
import { PomodoroUserSettingsUncheckedCreateNestedOneWithoutUserInput } from '../pomodoro-user-settings/pomodoro-user-settings-unchecked-create-nested-one-without-user.input';

@InputType()
export class UserUncheckedCreateInput {

    @Field(() => Int, {nullable:true})
    id?: number;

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

    @Field(() => StorageMemberUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    storageMemberships?: StorageMemberUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => LogUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    logs?: LogUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => DiscartItemUncheckedCreateNestedManyWithoutCreatedByInput, {nullable:true})
    discartItems?: DiscartItemUncheckedCreateNestedManyWithoutCreatedByInput;

    @Field(() => CommentUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    comments?: CommentUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => RatingUncheckedCreateNestedManyWithoutSellerInput, {nullable:true})
    ratingsAsSeller?: RatingUncheckedCreateNestedManyWithoutSellerInput;

    @Field(() => RatingUncheckedCreateNestedManyWithoutBuyerInput, {nullable:true})
    ratingsAsBuyer?: RatingUncheckedCreateNestedManyWithoutBuyerInput;

    @Field(() => UserAppAccessUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    apps?: UserAppAccessUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => FeedbackUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    feedbacks?: FeedbackUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => HomeOpsHouseholdUncheckedCreateNestedManyWithoutOwnerInput, {nullable:true})
    homeOpsHouseholdsOwned?: HomeOpsHouseholdUncheckedCreateNestedManyWithoutOwnerInput;

    @Field(() => HomeOpsHouseholdMemberUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    homeOpsHouseholdMemberships?: HomeOpsHouseholdMemberUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => HomeOpsTaskTemplateUncheckedCreateNestedManyWithoutCreatedByInput, {nullable:true})
    homeOpsTaskTemplatesCreated?: HomeOpsTaskTemplateUncheckedCreateNestedManyWithoutCreatedByInput;

    @Field(() => HomeOpsTaskTemplateUncheckedCreateNestedManyWithoutFixedAssigneeInput, {nullable:true})
    homeOpsTaskTemplatesAssigned?: HomeOpsTaskTemplateUncheckedCreateNestedManyWithoutFixedAssigneeInput;

    @Field(() => HomeOpsTaskInstanceUncheckedCreateNestedManyWithoutAssigneeInput, {nullable:true})
    homeOpsTaskInstancesAssigned?: HomeOpsTaskInstanceUncheckedCreateNestedManyWithoutAssigneeInput;

    @Field(() => HomeOpsTaskInstanceUncheckedCreateNestedManyWithoutCompletedByInput, {nullable:true})
    homeOpsTaskInstancesCompleted?: HomeOpsTaskInstanceUncheckedCreateNestedManyWithoutCompletedByInput;

    @Field(() => HomeOpsWorkloadLedgerUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    homeOpsWorkloadLedgers?: HomeOpsWorkloadLedgerUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => FeedProfileUncheckedCreateNestedOneWithoutUserInput, {nullable:true})
    feedProfile?: FeedProfileUncheckedCreateNestedOneWithoutUserInput;

    @Field(() => FeedItemStateUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    feedItemStates?: FeedItemStateUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => FeedEventUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    feedEvents?: FeedEventUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => FeedSourceNudgeUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    feedSourceNudges?: FeedSourceNudgeUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => FeedSourcePreferenceUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    feedSourcePreferences?: FeedSourcePreferenceUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => PortfolioUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    @Type(() => PortfolioUncheckedCreateNestedManyWithoutUserInput)
    portfolios?: PortfolioUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => CashflowCategoryUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    @Type(() => CashflowCategoryUncheckedCreateNestedManyWithoutUserInput)
    cashflowCategories?: CashflowCategoryUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => CashflowEntryUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    @Type(() => CashflowEntryUncheckedCreateNestedManyWithoutUserInput)
    cashflowEntries?: CashflowEntryUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => RecurringCashflowUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    @Type(() => RecurringCashflowUncheckedCreateNestedManyWithoutUserInput)
    recurringCashflows?: RecurringCashflowUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => ReviewCardBusinessUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    reviewCardBusinesses?: ReviewCardBusinessUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => ReviewCardProjectUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    reviewCardProjects?: ReviewCardProjectUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => ReviewCardPremiumRequestUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    reviewCardPremiumRequests?: ReviewCardPremiumRequestUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => BucketGoalUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    bucketGoals?: BucketGoalUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => BucketShareUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    bucketShares?: BucketShareUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => BucketVisionBoardUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    bucketVisionBoards?: BucketVisionBoardUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => DefinedInternalNoteUncheckedCreateNestedManyWithoutAuthorInput, {nullable:true})
    definedInternalNotes?: DefinedInternalNoteUncheckedCreateNestedManyWithoutAuthorInput;

    @Field(() => DefinedInvoiceUncheckedCreateNestedManyWithoutCreatedByInput, {nullable:true})
    @Type(() => DefinedInvoiceUncheckedCreateNestedManyWithoutCreatedByInput)
    definedInvoicesCreated?: DefinedInvoiceUncheckedCreateNestedManyWithoutCreatedByInput;

    @Field(() => DefinedProposalUncheckedCreateNestedManyWithoutCreatedByInput, {nullable:true})
    @Type(() => DefinedProposalUncheckedCreateNestedManyWithoutCreatedByInput)
    definedProposalsCreated?: DefinedProposalUncheckedCreateNestedManyWithoutCreatedByInput;

    @Field(() => DefinedOrganizationMemberUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    definedOrganizationMemberships?: DefinedOrganizationMemberUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => DefinedOrganizationBlogPostUncheckedCreateNestedManyWithoutCreatedByInput, {nullable:true})
    definedOrganizationBlogPostsCreated?: DefinedOrganizationBlogPostUncheckedCreateNestedManyWithoutCreatedByInput;

    @Field(() => DefinedOrganizationGalleryPostUncheckedCreateNestedManyWithoutCreatedByInput, {nullable:true})
    definedGalleryPostsCreated?: DefinedOrganizationGalleryPostUncheckedCreateNestedManyWithoutCreatedByInput;

    @Field(() => DefinedAcademyCourseUncheckedCreateNestedManyWithoutCreatedByInput, {nullable:true})
    definedAcademyCoursesCreated?: DefinedAcademyCourseUncheckedCreateNestedManyWithoutCreatedByInput;

    @Field(() => DefinedAcademyResourceUncheckedCreateNestedManyWithoutCreatedByInput, {nullable:true})
    definedAcademyResourcesCreated?: DefinedAcademyResourceUncheckedCreateNestedManyWithoutCreatedByInput;

    @Field(() => DefinedAcademyShortLinkUncheckedCreateNestedManyWithoutCreatedByInput, {nullable:true})
    definedAcademyShortLinksCreated?: DefinedAcademyShortLinkUncheckedCreateNestedManyWithoutCreatedByInput;

    @Field(() => DefinedAcademyEnrollmentUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    definedAcademyEnrollments?: DefinedAcademyEnrollmentUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => DefinedAcademyLessonProgressUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    definedAcademyLessonProgress?: DefinedAcademyLessonProgressUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => DefinedAcademyReferralUncheckedCreateNestedManyWithoutReferrerUserInput, {nullable:true})
    definedAcademyReferralsAsReferrer?: DefinedAcademyReferralUncheckedCreateNestedManyWithoutReferrerUserInput;

    @Field(() => DefinedAcademyReferralUncheckedCreateNestedManyWithoutReferredUserInput, {nullable:true})
    definedAcademyReferralsAsReferred?: DefinedAcademyReferralUncheckedCreateNestedManyWithoutReferredUserInput;

    @Field(() => DefinedAcademyUserCareerProfileUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    definedAcademyCareerProfiles?: DefinedAcademyUserCareerProfileUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => CspScheduleUnitMemberUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    cspScheduleUnitMemberships?: CspScheduleUnitMemberUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => CspScheduleRevisionUncheckedCreateNestedManyWithoutCreatedByInput, {nullable:true})
    cspScheduleRevisionsAuthored?: CspScheduleRevisionUncheckedCreateNestedManyWithoutCreatedByInput;

    @Field(() => CspScheduleAuditEventUncheckedCreateNestedManyWithoutActorInput, {nullable:true})
    cspScheduleAuditEvents?: CspScheduleAuditEventUncheckedCreateNestedManyWithoutActorInput;

    @Field(() => CspFacilityMemberUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    cspFacilityMemberships?: CspFacilityMemberUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => CspHousingAssignmentUncheckedCreateNestedManyWithoutVerifiedByInput, {nullable:true})
    cspHousingAssignmentsVerified?: CspHousingAssignmentUncheckedCreateNestedManyWithoutVerifiedByInput;

    @Field(() => CspDeescalationRequestUncheckedCreateNestedManyWithoutRequestedByInput, {nullable:true})
    cspDeescalationRequestsCreated?: CspDeescalationRequestUncheckedCreateNestedManyWithoutRequestedByInput;

    @Field(() => CspDeescalationRequestEventUncheckedCreateNestedManyWithoutActorInput, {nullable:true})
    cspDeescalationEvents?: CspDeescalationRequestEventUncheckedCreateNestedManyWithoutActorInput;

    @Field(() => CspShiftHandoffUncheckedCreateNestedManyWithoutAcknowledgedByInput, {nullable:true})
    cspShiftHandoffsAcknowledged?: CspShiftHandoffUncheckedCreateNestedManyWithoutAcknowledgedByInput;

    @Field(() => CspOperationsAuditEventUncheckedCreateNestedManyWithoutActorInput, {nullable:true})
    cspOperationsAuditEvents?: CspOperationsAuditEventUncheckedCreateNestedManyWithoutActorInput;

    @Field(() => CspPorterAssignmentUncheckedCreateNestedManyWithoutAssignedByInput, {nullable:true})
    cspPorterAssignmentsAssigned?: CspPorterAssignmentUncheckedCreateNestedManyWithoutAssignedByInput;

    @Field(() => CspPorterAssignmentUncheckedCreateNestedManyWithoutEndedByInput, {nullable:true})
    cspPorterAssignmentsEnded?: CspPorterAssignmentUncheckedCreateNestedManyWithoutEndedByInput;

    @Field(() => CspPorterAssignmentEventUncheckedCreateNestedManyWithoutActorInput, {nullable:true})
    cspPorterAssignmentEvents?: CspPorterAssignmentEventUncheckedCreateNestedManyWithoutActorInput;

    @Field(() => CspPorterCalendarExceptionUncheckedCreateNestedManyWithoutCreatedByInput, {nullable:true})
    cspPorterCalendarExceptions?: CspPorterCalendarExceptionUncheckedCreateNestedManyWithoutCreatedByInput;

    @Field(() => BillingCustomerUncheckedCreateNestedOneWithoutUserInput, {nullable:true})
    billingCustomer?: BillingCustomerUncheckedCreateNestedOneWithoutUserInput;

    @Field(() => BillingSubscriptionUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    billingSubscriptions?: BillingSubscriptionUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => PomodoroTaskUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    pomodoroTasks?: PomodoroTaskUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => PomodoroSessionUncheckedCreateNestedManyWithoutUserInput, {nullable:true})
    pomodoroSessions?: PomodoroSessionUncheckedCreateNestedManyWithoutUserInput;

    @Field(() => PomodoroUserSettingsUncheckedCreateNestedOneWithoutUserInput, {nullable:true})
    pomodoroSettings?: PomodoroUserSettingsUncheckedCreateNestedOneWithoutUserInput;
}
