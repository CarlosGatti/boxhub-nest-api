import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentEventWhereInput } from './csp-porter-assignment-event-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspPorterAssignmentEventTypeFilter } from '../prisma/enum-csp-porter-assignment-event-type-filter.input';
import { EnumCspPorterAssignmentStatusNullableFilter } from '../prisma/enum-csp-porter-assignment-status-nullable-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { CspPorterAssignmentRelationFilter } from '../csp-porter-assignment/csp-porter-assignment-relation-filter.input';
import { UserRelationFilter } from '../user/user-relation-filter.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterAssignmentEventWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => [CspPorterAssignmentEventWhereInput], {nullable:true})
    AND?: Array<CspPorterAssignmentEventWhereInput>;

    @Field(() => [CspPorterAssignmentEventWhereInput], {nullable:true})
    OR?: Array<CspPorterAssignmentEventWhereInput>;

    @Field(() => [CspPorterAssignmentEventWhereInput], {nullable:true})
    NOT?: Array<CspPorterAssignmentEventWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    assignmentId?: StringFilter;

    @Field(() => EnumCspPorterAssignmentEventTypeFilter, {nullable:true})
    eventType?: EnumCspPorterAssignmentEventTypeFilter;

    @Field(() => EnumCspPorterAssignmentStatusNullableFilter, {nullable:true})
    previousStatus?: EnumCspPorterAssignmentStatusNullableFilter;

    @Field(() => EnumCspPorterAssignmentStatusNullableFilter, {nullable:true})
    newStatus?: EnumCspPorterAssignmentStatusNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    actorUserId?: IntFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    occurredAt?: DateTimeFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    reason?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    administrativeNote?: StringNullableFilter;

    @Field(() => CspPorterAssignmentRelationFilter, {nullable:true})
    assignment?: CspPorterAssignmentRelationFilter;

    @Field(() => UserRelationFilter, {nullable:true})
    @Type(() => UserRelationFilter)
    actor?: UserRelationFilter;
}
