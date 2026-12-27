import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class UserCount {

    @Field(() => Int, {nullable:false})
    storageMemberships?: number;

    @Field(() => Int, {nullable:false})
    logs?: number;

    @Field(() => Int, {nullable:false})
    discartItems?: number;

    @Field(() => Int, {nullable:false})
    comments?: number;

    @Field(() => Int, {nullable:false})
    ratingsAsSeller?: number;

    @Field(() => Int, {nullable:false})
    ratingsAsBuyer?: number;

    @Field(() => Int, {nullable:false})
    apps?: number;

    @Field(() => Int, {nullable:false})
    feedbacks?: number;

    @Field(() => Int, {nullable:false})
    homeOpsHouseholdsOwned?: number;

    @Field(() => Int, {nullable:false})
    homeOpsHouseholdMemberships?: number;

    @Field(() => Int, {nullable:false})
    homeOpsTaskTemplatesCreated?: number;

    @Field(() => Int, {nullable:false})
    homeOpsTaskTemplatesAssigned?: number;

    @Field(() => Int, {nullable:false})
    homeOpsTaskInstancesAssigned?: number;

    @Field(() => Int, {nullable:false})
    homeOpsTaskInstancesCompleted?: number;

    @Field(() => Int, {nullable:false})
    homeOpsWorkloadLedgers?: number;

    @Field(() => Int, {nullable:false})
    feedItemStates?: number;

    @Field(() => Int, {nullable:false})
    feedEvents?: number;

    @Field(() => Int, {nullable:false})
    feedSourceNudges?: number;

    @Field(() => Int, {nullable:false})
    feedSourcePreferences?: number;

    @Field(() => Int, {nullable:false})
    portfolios?: number;

    @Field(() => Int, {nullable:false})
    cashflowCategories?: number;

    @Field(() => Int, {nullable:false})
    cashflowEntries?: number;

    @Field(() => Int, {nullable:false})
    recurringCashflows?: number;

    @Field(() => Int, {nullable:false})
    reviewCardBusinesses?: number;

    @Field(() => Int, {nullable:false})
    reviewCardProjects?: number;

    @Field(() => Int, {nullable:false})
    reviewCardPremiumRequests?: number;

    @Field(() => Int, {nullable:false})
    bucketGoals?: number;

    @Field(() => Int, {nullable:false})
    bucketShares?: number;

    @Field(() => Int, {nullable:false})
    bucketVisionBoards?: number;

    @Field(() => Int, {nullable:false})
    definedInternalNotes?: number;

    @Field(() => Int, {nullable:false})
    definedInvoicesCreated?: number;

    @Field(() => Int, {nullable:false})
    definedProposalsCreated?: number;

    @Field(() => Int, {nullable:false})
    definedOrganizationMemberships?: number;

    @Field(() => Int, {nullable:false})
    definedOrganizationBlogPostsCreated?: number;

    @Field(() => Int, {nullable:false})
    definedGalleryPostsCreated?: number;

    @Field(() => Int, {nullable:false})
    definedAcademyCoursesCreated?: number;

    @Field(() => Int, {nullable:false})
    definedAcademyResourcesCreated?: number;

    @Field(() => Int, {nullable:false})
    definedAcademyShortLinksCreated?: number;

    @Field(() => Int, {nullable:false})
    definedAcademyEnrollments?: number;

    @Field(() => Int, {nullable:false})
    definedAcademyLessonProgress?: number;

    @Field(() => Int, {nullable:false})
    definedAcademyReferralsAsReferrer?: number;

    @Field(() => Int, {nullable:false})
    definedAcademyReferralsAsReferred?: number;

    @Field(() => Int, {nullable:false})
    definedAcademyCareerProfiles?: number;

    @Field(() => Int, {nullable:false})
    cspScheduleUnitMemberships?: number;

    @Field(() => Int, {nullable:false})
    cspScheduleRevisionsAuthored?: number;

    @Field(() => Int, {nullable:false})
    cspScheduleAuditEvents?: number;

    @Field(() => Int, {nullable:false})
    cspFacilityMemberships?: number;

    @Field(() => Int, {nullable:false})
    cspHousingAssignmentsVerified?: number;

    @Field(() => Int, {nullable:false})
    cspDeescalationRequestsCreated?: number;

    @Field(() => Int, {nullable:false})
    cspDeescalationEvents?: number;

    @Field(() => Int, {nullable:false})
    cspShiftHandoffsAcknowledged?: number;

    @Field(() => Int, {nullable:false})
    cspOperationsAuditEvents?: number;

    @Field(() => Int, {nullable:false})
    cspPorterAssignmentsAssigned?: number;

    @Field(() => Int, {nullable:false})
    cspPorterAssignmentsEnded?: number;

    @Field(() => Int, {nullable:false})
    cspPorterAssignmentEvents?: number;

    @Field(() => Int, {nullable:false})
    cspPorterCalendarExceptions?: number;

    @Field(() => Int, {nullable:false})
    billingSubscriptions?: number;

    @Field(() => Int, {nullable:false})
    pomodoroTasks?: number;

    @Field(() => Int, {nullable:false})
    pomodoroSessions?: number;
}
