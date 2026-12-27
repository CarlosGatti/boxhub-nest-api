import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentStatus } from './csp-porter-assignment-status.enum';
import { NestedEnumCspPorterAssignmentStatusFilter } from './nested-enum-csp-porter-assignment-status-filter.input';

@InputType()
export class EnumCspPorterAssignmentStatusFilter {

    @Field(() => CspPorterAssignmentStatus, {nullable:true})
    equals?: keyof typeof CspPorterAssignmentStatus;

    @Field(() => [CspPorterAssignmentStatus], {nullable:true})
    in?: Array<keyof typeof CspPorterAssignmentStatus>;

    @Field(() => [CspPorterAssignmentStatus], {nullable:true})
    notIn?: Array<keyof typeof CspPorterAssignmentStatus>;

    @Field(() => NestedEnumCspPorterAssignmentStatusFilter, {nullable:true})
    not?: NestedEnumCspPorterAssignmentStatusFilter;
}
