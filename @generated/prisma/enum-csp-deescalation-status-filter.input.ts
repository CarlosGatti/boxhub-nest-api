import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationStatus } from './csp-deescalation-status.enum';
import { NestedEnumCspDeescalationStatusFilter } from './nested-enum-csp-deescalation-status-filter.input';

@InputType()
export class EnumCspDeescalationStatusFilter {

    @Field(() => CspDeescalationStatus, {nullable:true})
    equals?: keyof typeof CspDeescalationStatus;

    @Field(() => [CspDeescalationStatus], {nullable:true})
    in?: Array<keyof typeof CspDeescalationStatus>;

    @Field(() => [CspDeescalationStatus], {nullable:true})
    notIn?: Array<keyof typeof CspDeescalationStatus>;

    @Field(() => NestedEnumCspDeescalationStatusFilter, {nullable:true})
    not?: NestedEnumCspDeescalationStatusFilter;
}
