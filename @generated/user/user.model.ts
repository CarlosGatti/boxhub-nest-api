import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Role } from '../prisma/role.enum';
import { StorageMember } from '../storage-member/storage-member.model';
import { Log } from '../log/log.model';
import { DiscartItem } from '../discart-item/discart-item.model';
import { Comment } from '../comment/comment.model';
import { Rating } from '../rating/rating.model';
import { UserAppAccess } from '../user-app-access/user-app-access.model';
import { Feedback } from '../feedback/feedback.model';
import { HomeOpsHousehold } from '../home-ops-household/home-ops-household.model';
import { HomeOpsHouseholdMember } from '../home-ops-household-member/home-ops-household-member.model';
import { HomeOpsTaskTemplate } from '../home-ops-task-template/home-ops-task-template.model';
import { HomeOpsTaskInstance } from '../home-ops-task-instance/home-ops-task-instance.model';
import { HomeOpsWorkloadLedger } from '../home-ops-workload-ledger/home-ops-workload-ledger.model';
import { FeedProfile } from '../feed-profile/feed-profile.model';
import { FeedItemState } from '../feed-item-state/feed-item-state.model';
import { FeedEvent } from '../feed-event/feed-event.model';
import { FeedSourceNudge } from '../feed-source-nudge/feed-source-nudge.model';
import { FeedSourcePreference } from '../feed-source-preference/feed-source-preference.model';
import { Portfolio } from '../portfolio/portfolio.model';
import { CashflowCategory } from '../cashflow-category/cashflow-category.model';
import { CashflowEntry } from '../cashflow-entry/cashflow-entry.model';
import { RecurringCashflow } from '../recurring-cashflow/recurring-cashflow.model';
import { ReviewCardBusiness } from '../review-card-business/review-card-business.model';
import { ReviewCardProject } from '../review-card-project/review-card-project.model';
import { ReviewCardPremiumRequest } from '../review-card-premium-request/review-card-premium-request.model';
import { BucketGoal } from '../bucket-goal/bucket-goal.model';
import { BucketShare } from '../bucket-share/bucket-share.model';
import { BucketVisionBoard } from '../bucket-vision-board/bucket-vision-board.model';
import { DefinedInternalNote } from '../defined-internal-note/defined-internal-note.model';
import { DefinedInvoice } from '../defined-invoice/defined-invoice.model';
import { DefinedProposal } from '../defined-proposal/defined-proposal.model';
import { DefinedOrganizationMember } from '../defined-organization-member/defined-organization-member.model';
import { DefinedOrganizationBlogPost } from '../defined-organization-blog-post/defined-organization-blog-post.model';
import { DefinedOrganizationGalleryPost } from '../defined-organization-gallery-post/defined-organization-gallery-post.model';
import { DefinedAcademyCourse } from '../defined-academy-course/defined-academy-course.model';
import { DefinedAcademyResource } from '../defined-academy-resource/defined-academy-resource.model';
import { DefinedAcademyShortLink } from '../defined-academy-short-link/defined-academy-short-link.model';
import { DefinedAcademyEnrollment } from '../defined-academy-enrollment/defined-academy-enrollment.model';
import { DefinedAcademyLessonProgress } from '../defined-academy-lesson-progress/defined-academy-lesson-progress.model';
import { DefinedAcademyReferral } from '../defined-academy-referral/defined-academy-referral.model';
import { DefinedAcademyUserCareerProfile } from '../defined-academy-user-career-profile/defined-academy-user-career-profile.model';
import { CspScheduleUnitMember } from '../csp-schedule-unit-member/csp-schedule-unit-member.model';
import { CspScheduleRevision } from '../csp-schedule-revision/csp-schedule-revision.model';
import { CspScheduleAuditEvent } from '../csp-schedule-audit-event/csp-schedule-audit-event.model';
import { CspFacilityMember } from '../csp-facility-member/csp-facility-member.model';
import { CspHousingAssignment } from '../csp-housing-assignment/csp-housing-assignment.model';
import { CspDeescalationRequest } from '../csp-deescalation-request/csp-deescalation-request.model';
import { CspDeescalationRequestEvent } from '../csp-deescalation-request-event/csp-deescalation-request-event.model';
import { CspShiftHandoff } from '../csp-shift-handoff/csp-shift-handoff.model';
import { CspOperationsAuditEvent } from '../csp-operations-audit-event/csp-operations-audit-event.model';
import { CspPorterAssignment } from '../csp-porter-assignment/csp-porter-assignment.model';
import { CspPorterAssignmentEvent } from '../csp-porter-assignment-event/csp-porter-assignment-event.model';
import { CspPorterCalendarException } from '../csp-porter-calendar-exception/csp-porter-calendar-exception.model';
import { BillingCustomer } from '../billing-customer/billing-customer.model';
import { BillingSubscription } from '../billing-subscription/billing-subscription.model';
import { PomodoroTask } from '../pomodoro-task/pomodoro-task.model';
import { PomodoroSession } from '../pomodoro-session/pomodoro-session.model';
import { PomodoroUserSettings } from '../pomodoro-user-settings/pomodoro-user-settings.model';
import { UserCount } from './user-count.output';

@ObjectType()
export class User {

    @Field(() => ID, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    email!: string;

    @Field(() => String, {nullable:false})
    password!: string;

    @Field(() => String, {nullable:false})
    firstName!: string;

    @Field(() => String, {nullable:false})
    lastName!: string;

    @Field(() => String, {nullable:true})
    nickname!: string | null;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    public!: boolean;

    @Field(() => Role, {nullable:false,defaultValue:'USER'})
    role!: keyof typeof Role;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    emailVerified!: boolean;

    @Field(() => String, {nullable:true})
    verificationTokenHash!: string | null;

    @Field(() => Date, {nullable:true})
    verificationTokenExpiresAt!: Date | null;

    @Field(() => String, {nullable:true})
    profilePicture!: string | null;

    @Field(() => String, {nullable:true})
    about!: string | null;

    @Field(() => String, {nullable:true})
    contactPhone!: string | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    isPremium!: boolean;

    @Field(() => String, {nullable:true})
    subscriptionId!: string | null;

    @Field(() => Date, {nullable:true})
    expiresAt!: Date | null;

    @Field(() => Date, {nullable:true})
    willExpireAt!: Date | null;

    @Field(() => String, {nullable:true})
    apartment!: string | null;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    isApprovedResident!: boolean;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    isAdmin!: boolean;

    @Field(() => [StorageMember], {nullable:true})
    storageMemberships?: Array<StorageMember>;

    @Field(() => [Log], {nullable:true})
    logs?: Array<Log>;

    @Field(() => [DiscartItem], {nullable:true})
    discartItems?: Array<DiscartItem>;

    @Field(() => [Comment], {nullable:true})
    comments?: Array<Comment>;

    @Field(() => [Rating], {nullable:true})
    ratingsAsSeller?: Array<Rating>;

    @Field(() => [Rating], {nullable:true})
    ratingsAsBuyer?: Array<Rating>;

    @Field(() => [UserAppAccess], {nullable:true})
    apps?: Array<UserAppAccess>;

    @Field(() => [Feedback], {nullable:true})
    feedbacks?: Array<Feedback>;

    @Field(() => [HomeOpsHousehold], {nullable:true})
    homeOpsHouseholdsOwned?: Array<HomeOpsHousehold>;

    @Field(() => [HomeOpsHouseholdMember], {nullable:true})
    homeOpsHouseholdMemberships?: Array<HomeOpsHouseholdMember>;

    @Field(() => [HomeOpsTaskTemplate], {nullable:true})
    homeOpsTaskTemplatesCreated?: Array<HomeOpsTaskTemplate>;

    @Field(() => [HomeOpsTaskTemplate], {nullable:true})
    homeOpsTaskTemplatesAssigned?: Array<HomeOpsTaskTemplate>;

    @Field(() => [HomeOpsTaskInstance], {nullable:true})
    homeOpsTaskInstancesAssigned?: Array<HomeOpsTaskInstance>;

    @Field(() => [HomeOpsTaskInstance], {nullable:true})
    homeOpsTaskInstancesCompleted?: Array<HomeOpsTaskInstance>;

    @Field(() => [HomeOpsWorkloadLedger], {nullable:true})
    homeOpsWorkloadLedgers?: Array<HomeOpsWorkloadLedger>;

    @Field(() => FeedProfile, {nullable:true})
    feedProfile?: FeedProfile | null;

    @Field(() => [FeedItemState], {nullable:true})
    feedItemStates?: Array<FeedItemState>;

    @Field(() => [FeedEvent], {nullable:true})
    feedEvents?: Array<FeedEvent>;

    @Field(() => [FeedSourceNudge], {nullable:true})
    feedSourceNudges?: Array<FeedSourceNudge>;

    @Field(() => [FeedSourcePreference], {nullable:true})
    feedSourcePreferences?: Array<FeedSourcePreference>;

    @Field(() => [Portfolio], {nullable:true})
    portfolios?: Array<Portfolio>;

    @Field(() => [CashflowCategory], {nullable:true})
    cashflowCategories?: Array<CashflowCategory>;

    @Field(() => [CashflowEntry], {nullable:true})
    cashflowEntries?: Array<CashflowEntry>;

    @Field(() => [RecurringCashflow], {nullable:true})
    recurringCashflows?: Array<RecurringCashflow>;

    @Field(() => [ReviewCardBusiness], {nullable:true})
    reviewCardBusinesses?: Array<ReviewCardBusiness>;

    @Field(() => [ReviewCardProject], {nullable:true})
    reviewCardProjects?: Array<ReviewCardProject>;

    @Field(() => [ReviewCardPremiumRequest], {nullable:true})
    reviewCardPremiumRequests?: Array<ReviewCardPremiumRequest>;

    @Field(() => [BucketGoal], {nullable:true})
    bucketGoals?: Array<BucketGoal>;

    @Field(() => [BucketShare], {nullable:true})
    bucketShares?: Array<BucketShare>;

    @Field(() => [BucketVisionBoard], {nullable:true})
    bucketVisionBoards?: Array<BucketVisionBoard>;

    @Field(() => [DefinedInternalNote], {nullable:true})
    definedInternalNotes?: Array<DefinedInternalNote>;

    @Field(() => [DefinedInvoice], {nullable:true})
    definedInvoicesCreated?: Array<DefinedInvoice>;

    @Field(() => [DefinedProposal], {nullable:true})
    definedProposalsCreated?: Array<DefinedProposal>;

    @Field(() => [DefinedOrganizationMember], {nullable:true})
    definedOrganizationMemberships?: Array<DefinedOrganizationMember>;

    @Field(() => [DefinedOrganizationBlogPost], {nullable:true})
    definedOrganizationBlogPostsCreated?: Array<DefinedOrganizationBlogPost>;

    @Field(() => [DefinedOrganizationGalleryPost], {nullable:true})
    definedGalleryPostsCreated?: Array<DefinedOrganizationGalleryPost>;

    @Field(() => [DefinedAcademyCourse], {nullable:true})
    definedAcademyCoursesCreated?: Array<DefinedAcademyCourse>;

    @Field(() => [DefinedAcademyResource], {nullable:true})
    definedAcademyResourcesCreated?: Array<DefinedAcademyResource>;

    @Field(() => [DefinedAcademyShortLink], {nullable:true})
    definedAcademyShortLinksCreated?: Array<DefinedAcademyShortLink>;

    @Field(() => [DefinedAcademyEnrollment], {nullable:true})
    definedAcademyEnrollments?: Array<DefinedAcademyEnrollment>;

    @Field(() => [DefinedAcademyLessonProgress], {nullable:true})
    definedAcademyLessonProgress?: Array<DefinedAcademyLessonProgress>;

    @Field(() => [DefinedAcademyReferral], {nullable:true})
    definedAcademyReferralsAsReferrer?: Array<DefinedAcademyReferral>;

    @Field(() => [DefinedAcademyReferral], {nullable:true})
    definedAcademyReferralsAsReferred?: Array<DefinedAcademyReferral>;

    @Field(() => [DefinedAcademyUserCareerProfile], {nullable:true})
    definedAcademyCareerProfiles?: Array<DefinedAcademyUserCareerProfile>;

    @Field(() => [CspScheduleUnitMember], {nullable:true})
    cspScheduleUnitMemberships?: Array<CspScheduleUnitMember>;

    @Field(() => [CspScheduleRevision], {nullable:true})
    cspScheduleRevisionsAuthored?: Array<CspScheduleRevision>;

    @Field(() => [CspScheduleAuditEvent], {nullable:true})
    cspScheduleAuditEvents?: Array<CspScheduleAuditEvent>;

    @Field(() => [CspFacilityMember], {nullable:true})
    cspFacilityMemberships?: Array<CspFacilityMember>;

    @Field(() => [CspHousingAssignment], {nullable:true})
    cspHousingAssignmentsVerified?: Array<CspHousingAssignment>;

    @Field(() => [CspDeescalationRequest], {nullable:true})
    cspDeescalationRequestsCreated?: Array<CspDeescalationRequest>;

    @Field(() => [CspDeescalationRequestEvent], {nullable:true})
    cspDeescalationEvents?: Array<CspDeescalationRequestEvent>;

    @Field(() => [CspShiftHandoff], {nullable:true})
    cspShiftHandoffsAcknowledged?: Array<CspShiftHandoff>;

    @Field(() => [CspOperationsAuditEvent], {nullable:true})
    cspOperationsAuditEvents?: Array<CspOperationsAuditEvent>;

    @Field(() => [CspPorterAssignment], {nullable:true})
    cspPorterAssignmentsAssigned?: Array<CspPorterAssignment>;

    @Field(() => [CspPorterAssignment], {nullable:true})
    cspPorterAssignmentsEnded?: Array<CspPorterAssignment>;

    @Field(() => [CspPorterAssignmentEvent], {nullable:true})
    cspPorterAssignmentEvents?: Array<CspPorterAssignmentEvent>;

    @Field(() => [CspPorterCalendarException], {nullable:true})
    cspPorterCalendarExceptions?: Array<CspPorterCalendarException>;

    @Field(() => BillingCustomer, {nullable:true})
    billingCustomer?: BillingCustomer | null;

    @Field(() => [BillingSubscription], {nullable:true})
    billingSubscriptions?: Array<BillingSubscription>;

    @Field(() => [PomodoroTask], {nullable:true})
    pomodoroTasks?: Array<PomodoroTask>;

    @Field(() => [PomodoroSession], {nullable:true})
    pomodoroSessions?: Array<PomodoroSession>;

    @Field(() => PomodoroUserSettings, {nullable:true})
    pomodoroSettings?: PomodoroUserSettings | null;

    @Field(() => UserCount, {nullable:false})
    _count?: UserCount;
}
