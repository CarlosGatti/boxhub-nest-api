import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentEventType } from './csp-porter-assignment-event-type.enum';
import { NestedEnumCspPorterAssignmentEventTypeFilter } from './nested-enum-csp-porter-assignment-event-type-filter.input';

@InputType()
export class EnumCspPorterAssignmentEventTypeFilter {

    @Field(() => CspPorterAssignmentEventType, {nullable:true})
    equals?: keyof typeof CspPorterAssignmentEventType;

    @Field(() => [CspPorterAssignmentEventType], {nullable:true})
    in?: Array<keyof typeof CspPorterAssignmentEventType>;

    @Field(() => [CspPorterAssignmentEventType], {nullable:true})
    notIn?: Array<keyof typeof CspPorterAssignmentEventType>;

    @Field(() => NestedEnumCspPorterAssignmentEventTypeFilter, {nullable:true})
    not?: NestedEnumCspPorterAssignmentEventTypeFilter;
}
