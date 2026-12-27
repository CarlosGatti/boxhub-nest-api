import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestFacilityIdPublicIdCompoundUniqueInput } from './csp-deescalation-request-facility-id-public-id-compound-unique.input';
import { CspDeescalationRequestWhereInput } from './csp-deescalation-request-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspDeescalationStatusFilter } from '../prisma/enum-csp-deescalation-status-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { CspOperationsFacilityRelationFilter } from '../csp-operations-facility/csp-operations-facility-relation-filter.input';
import { CspInmateRelationFilter } from '../csp-inmate/csp-inmate-relation-filter.input';
import { UserRelationFilter } from '../user/user-relation-filter.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestEventListRelationFilter } from '../csp-deescalation-request-event/csp-deescalation-request-event-list-relation-filter.input';
import { CspShiftHandoffRequestListRelationFilter } from '../csp-shift-handoff-request/csp-shift-handoff-request-list-relation-filter.input';

@InputType()
export class CspDeescalationRequestWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspDeescalationRequestFacilityIdPublicIdCompoundUniqueInput, {nullable:true})
    facilityId_publicId?: CspDeescalationRequestFacilityIdPublicIdCompoundUniqueInput;

    @Field(() => [CspDeescalationRequestWhereInput], {nullable:true})
    AND?: Array<CspDeescalationRequestWhereInput>;

    @Field(() => [CspDeescalationRequestWhereInput], {nullable:true})
    OR?: Array<CspDeescalationRequestWhereInput>;

    @Field(() => [CspDeescalationRequestWhereInput], {nullable:true})
    NOT?: Array<CspDeescalationRequestWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    publicId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    inmateId?: StringFilter;

    @Field(() => EnumCspDeescalationStatusFilter, {nullable:true})
    status?: EnumCspDeescalationStatusFilter;

    @Field(() => IntFilter, {nullable:true})
    lockVersion?: IntFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    requestedAt?: DateTimeFilter;

    @Field(() => IntFilter, {nullable:true})
    requestedByUserId?: IntFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    assignedTeamLabel?: StringNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    reviewedAt?: DateTimeNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    completedAt?: DateTimeNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    administrativeNote?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    createdShiftCode?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    responsibleTeamLabel?: StringNullableFilter;

    @Field(() => CspOperationsFacilityRelationFilter, {nullable:true})
    facility?: CspOperationsFacilityRelationFilter;

    @Field(() => CspInmateRelationFilter, {nullable:true})
    inmate?: CspInmateRelationFilter;

    @Field(() => UserRelationFilter, {nullable:true})
    @Type(() => UserRelationFilter)
    requestedBy?: UserRelationFilter;

    @Field(() => CspDeescalationRequestEventListRelationFilter, {nullable:true})
    events?: CspDeescalationRequestEventListRelationFilter;

    @Field(() => CspShiftHandoffRequestListRelationFilter, {nullable:true})
    handoffLinks?: CspShiftHandoffRequestListRelationFilter;
}
