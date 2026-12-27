import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationStatus } from './csp-deescalation-status.enum';

@InputType()
export class NestedEnumCspDeescalationStatusFilter {

    @Field(() => CspDeescalationStatus, {nullable:true})
    equals?: keyof typeof CspDeescalationStatus;

    @Field(() => [CspDeescalationStatus], {nullable:true})
    in?: Array<keyof typeof CspDeescalationStatus>;

    @Field(() => [CspDeescalationStatus], {nullable:true})
    notIn?: Array<keyof typeof CspDeescalationStatus>;

    @Field(() => NestedEnumCspDeescalationStatusFilter, {nullable:true})
    not?: NestedEnumCspDeescalationStatusFilter;
}
