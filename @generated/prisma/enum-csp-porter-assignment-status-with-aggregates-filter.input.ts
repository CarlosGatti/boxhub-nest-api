import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentStatus } from './csp-porter-assignment-status.enum';
import { NestedEnumCspPorterAssignmentStatusWithAggregatesFilter } from './nested-enum-csp-porter-assignment-status-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCspPorterAssignmentStatusFilter } from './nested-enum-csp-porter-assignment-status-filter.input';

@InputType()
export class EnumCspPorterAssignmentStatusWithAggregatesFilter {

    @Field(() => CspPorterAssignmentStatus, {nullable:true})
    equals?: keyof typeof CspPorterAssignmentStatus;

    @Field(() => [CspPorterAssignmentStatus], {nullable:true})
    in?: Array<keyof typeof CspPorterAssignmentStatus>;

    @Field(() => [CspPorterAssignmentStatus], {nullable:true})
    notIn?: Array<keyof typeof CspPorterAssignmentStatus>;

    @Field(() => NestedEnumCspPorterAssignmentStatusWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspPorterAssignmentStatusWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCspPorterAssignmentStatusFilter, {nullable:true})
    _min?: NestedEnumCspPorterAssignmentStatusFilter;

    @Field(() => NestedEnumCspPorterAssignmentStatusFilter, {nullable:true})
    _max?: NestedEnumCspPorterAssignmentStatusFilter;
}
