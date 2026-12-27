import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentStatus } from './csp-porter-assignment-status.enum';
import { NestedEnumCspPorterAssignmentStatusNullableFilter } from './nested-enum-csp-porter-assignment-status-nullable-filter.input';

@InputType()
export class EnumCspPorterAssignmentStatusNullableFilter {

    @Field(() => CspPorterAssignmentStatus, {nullable:true})
    equals?: keyof typeof CspPorterAssignmentStatus;

    @Field(() => [CspPorterAssignmentStatus], {nullable:true})
    in?: Array<keyof typeof CspPorterAssignmentStatus>;

    @Field(() => [CspPorterAssignmentStatus], {nullable:true})
    notIn?: Array<keyof typeof CspPorterAssignmentStatus>;

    @Field(() => NestedEnumCspPorterAssignmentStatusNullableFilter, {nullable:true})
    not?: NestedEnumCspPorterAssignmentStatusNullableFilter;
}
