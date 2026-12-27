import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { EnumCspPorterAssignmentEventTypeWithAggregatesFilter } from '../prisma/enum-csp-porter-assignment-event-type-with-aggregates-filter.input';
import { EnumCspPorterAssignmentStatusNullableWithAggregatesFilter } from '../prisma/enum-csp-porter-assignment-status-nullable-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';

@InputType()
export class CspPorterAssignmentEventScalarWhereWithAggregatesInput {

    @Field(() => [CspPorterAssignmentEventScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspPorterAssignmentEventScalarWhereWithAggregatesInput>;

    @Field(() => [CspPorterAssignmentEventScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspPorterAssignmentEventScalarWhereWithAggregatesInput>;

    @Field(() => [CspPorterAssignmentEventScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspPorterAssignmentEventScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    assignmentId?: StringWithAggregatesFilter;

    @Field(() => EnumCspPorterAssignmentEventTypeWithAggregatesFilter, {nullable:true})
    eventType?: EnumCspPorterAssignmentEventTypeWithAggregatesFilter;

    @Field(() => EnumCspPorterAssignmentStatusNullableWithAggregatesFilter, {nullable:true})
    previousStatus?: EnumCspPorterAssignmentStatusNullableWithAggregatesFilter;

    @Field(() => EnumCspPorterAssignmentStatusNullableWithAggregatesFilter, {nullable:true})
    newStatus?: EnumCspPorterAssignmentStatusNullableWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    actorUserId?: IntWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    occurredAt?: DateTimeWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    reason?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    administrativeNote?: StringNullableWithAggregatesFilter;
}
