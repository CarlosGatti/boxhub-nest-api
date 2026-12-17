import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAssignmentType } from './csp-assignment-type.enum';
import { NestedEnumCspAssignmentTypeFilter } from './nested-enum-csp-assignment-type-filter.input';

@InputType()
export class EnumCspAssignmentTypeFilter {

    @Field(() => CspAssignmentType, {nullable:true})
    equals?: keyof typeof CspAssignmentType;

    @Field(() => [CspAssignmentType], {nullable:true})
    in?: Array<keyof typeof CspAssignmentType>;

    @Field(() => [CspAssignmentType], {nullable:true})
    notIn?: Array<keyof typeof CspAssignmentType>;

    @Field(() => NestedEnumCspAssignmentTypeFilter, {nullable:true})
    not?: NestedEnumCspAssignmentTypeFilter;
}
