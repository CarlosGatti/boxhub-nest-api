import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentStatus } from './csp-porter-assignment-status.enum';
import { NestedIntNullableFilter } from './nested-int-nullable-filter.input';
import { NestedEnumCspPorterAssignmentStatusNullableFilter } from './nested-enum-csp-porter-assignment-status-nullable-filter.input';

@InputType()
export class NestedEnumCspPorterAssignmentStatusNullableWithAggregatesFilter {

    @Field(() => CspPorterAssignmentStatus, {nullable:true})
    equals?: keyof typeof CspPorterAssignmentStatus;

    @Field(() => [CspPorterAssignmentStatus], {nullable:true})
    in?: Array<keyof typeof CspPorterAssignmentStatus>;

    @Field(() => [CspPorterAssignmentStatus], {nullable:true})
    notIn?: Array<keyof typeof CspPorterAssignmentStatus>;

    @Field(() => NestedEnumCspPorterAssignmentStatusNullableWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspPorterAssignmentStatusNullableWithAggregatesFilter;

    @Field(() => NestedIntNullableFilter, {nullable:true})
    _count?: NestedIntNullableFilter;

    @Field(() => NestedEnumCspPorterAssignmentStatusNullableFilter, {nullable:true})
    _min?: NestedEnumCspPorterAssignmentStatusNullableFilter;

    @Field(() => NestedEnumCspPorterAssignmentStatusNullableFilter, {nullable:true})
    _max?: NestedEnumCspPorterAssignmentStatusNullableFilter;
}
