import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentEventType } from './csp-porter-assignment-event-type.enum';
import { NestedEnumCspPorterAssignmentEventTypeWithAggregatesFilter } from './nested-enum-csp-porter-assignment-event-type-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCspPorterAssignmentEventTypeFilter } from './nested-enum-csp-porter-assignment-event-type-filter.input';

@InputType()
export class EnumCspPorterAssignmentEventTypeWithAggregatesFilter {

    @Field(() => CspPorterAssignmentEventType, {nullable:true})
    equals?: keyof typeof CspPorterAssignmentEventType;

    @Field(() => [CspPorterAssignmentEventType], {nullable:true})
    in?: Array<keyof typeof CspPorterAssignmentEventType>;

    @Field(() => [CspPorterAssignmentEventType], {nullable:true})
    notIn?: Array<keyof typeof CspPorterAssignmentEventType>;

    @Field(() => NestedEnumCspPorterAssignmentEventTypeWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspPorterAssignmentEventTypeWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCspPorterAssignmentEventTypeFilter, {nullable:true})
    _min?: NestedEnumCspPorterAssignmentEventTypeFilter;

    @Field(() => NestedEnumCspPorterAssignmentEventTypeFilter, {nullable:true})
    _max?: NestedEnumCspPorterAssignmentEventTypeFilter;
}
