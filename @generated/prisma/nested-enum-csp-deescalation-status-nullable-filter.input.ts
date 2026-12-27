import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationStatus } from './csp-deescalation-status.enum';

@InputType()
export class NestedEnumCspDeescalationStatusNullableFilter {

    @Field(() => CspDeescalationStatus, {nullable:true})
    equals?: keyof typeof CspDeescalationStatus;

    @Field(() => [CspDeescalationStatus], {nullable:true})
    in?: Array<keyof typeof CspDeescalationStatus>;

    @Field(() => [CspDeescalationStatus], {nullable:true})
    notIn?: Array<keyof typeof CspDeescalationStatus>;

    @Field(() => NestedEnumCspDeescalationStatusNullableFilter, {nullable:true})
    not?: NestedEnumCspDeescalationStatusNullableFilter;
}
