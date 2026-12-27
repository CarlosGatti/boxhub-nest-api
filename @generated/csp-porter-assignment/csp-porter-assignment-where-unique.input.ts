import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentWhereInput } from './csp-porter-assignment-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspPorterAssignmentStatusFilter } from '../prisma/enum-csp-porter-assignment-status-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { CspOperationsFacilityRelationFilter } from '../csp-operations-facility/csp-operations-facility-relation-filter.input';
import { CspPorterPositionRelationFilter } from '../csp-porter-position/csp-porter-position-relation-filter.input';
import { CspInmateRelationFilter } from '../csp-inmate/csp-inmate-relation-filter.input';
import { UserRelationFilter } from '../user/user-relation-filter.input';
import { Type } from 'class-transformer';
import { UserNullableRelationFilter } from '../user/user-nullable-relation-filter.input';
import { CspPorterAssignmentNullableRelationFilter } from './csp-porter-assignment-nullable-relation-filter.input';
import { CspPorterAssignmentListRelationFilter } from './csp-porter-assignment-list-relation-filter.input';
import { CspPorterAssignmentEventListRelationFilter } from '../csp-porter-assignment-event/csp-porter-assignment-event-list-relation-filter.input';

@InputType()
export class CspPorterAssignmentWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => [CspPorterAssignmentWhereInput], {nullable:true})
    AND?: Array<CspPorterAssignmentWhereInput>;

    @Field(() => [CspPorterAssignmentWhereInput], {nullable:true})
    OR?: Array<CspPorterAssignmentWhereInput>;

    @Field(() => [CspPorterAssignmentWhereInput], {nullable:true})
    NOT?: Array<CspPorterAssignmentWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    positionId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    inmateId?: StringFilter;

    @Field(() => EnumCspPorterAssignmentStatusFilter, {nullable:true})
    status?: EnumCspPorterAssignmentStatusFilter;

    @Field(() => IntFilter, {nullable:true})
    lockVersion?: IntFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    voluntaryParticipationConfirmedAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    assignedAt?: DateTimeFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    endedAt?: DateTimeNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    assignedByUserId?: IntFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    endedByUserId?: IntNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    endReason?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    administrativeNote?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    replacesAssignmentId?: StringNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => CspOperationsFacilityRelationFilter, {nullable:true})
    facility?: CspOperationsFacilityRelationFilter;

    @Field(() => CspPorterPositionRelationFilter, {nullable:true})
    position?: CspPorterPositionRelationFilter;

    @Field(() => CspInmateRelationFilter, {nullable:true})
    inmate?: CspInmateRelationFilter;

    @Field(() => UserRelationFilter, {nullable:true})
    @Type(() => UserRelationFilter)
    assignedBy?: UserRelationFilter;

    @Field(() => UserNullableRelationFilter, {nullable:true})
    @Type(() => UserNullableRelationFilter)
    endedBy?: UserNullableRelationFilter;

    @Field(() => CspPorterAssignmentNullableRelationFilter, {nullable:true})
    replacesAssignment?: CspPorterAssignmentNullableRelationFilter;

    @Field(() => CspPorterAssignmentListRelationFilter, {nullable:true})
    replacementFor?: CspPorterAssignmentListRelationFilter;

    @Field(() => CspPorterAssignmentEventListRelationFilter, {nullable:true})
    events?: CspPorterAssignmentEventListRelationFilter;
}
