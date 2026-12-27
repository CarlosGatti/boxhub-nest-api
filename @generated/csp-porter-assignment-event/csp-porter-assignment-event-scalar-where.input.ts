import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspPorterAssignmentEventTypeFilter } from '../prisma/enum-csp-porter-assignment-event-type-filter.input';
import { EnumCspPorterAssignmentStatusNullableFilter } from '../prisma/enum-csp-porter-assignment-status-nullable-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';

@InputType()
export class CspPorterAssignmentEventScalarWhereInput {

    @Field(() => [CspPorterAssignmentEventScalarWhereInput], {nullable:true})
    AND?: Array<CspPorterAssignmentEventScalarWhereInput>;

    @Field(() => [CspPorterAssignmentEventScalarWhereInput], {nullable:true})
    OR?: Array<CspPorterAssignmentEventScalarWhereInput>;

    @Field(() => [CspPorterAssignmentEventScalarWhereInput], {nullable:true})
    NOT?: Array<CspPorterAssignmentEventScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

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
}
