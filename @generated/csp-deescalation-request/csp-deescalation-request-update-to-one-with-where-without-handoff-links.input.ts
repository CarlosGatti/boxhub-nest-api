import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestWhereInput } from './csp-deescalation-request-where.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestUpdateWithoutHandoffLinksInput } from './csp-deescalation-request-update-without-handoff-links.input';

@InputType()
export class CspDeescalationRequestUpdateToOneWithWhereWithoutHandoffLinksInput {

    @Field(() => CspDeescalationRequestWhereInput, {nullable:true})
    @Type(() => CspDeescalationRequestWhereInput)
    where?: CspDeescalationRequestWhereInput;

    @Field(() => CspDeescalationRequestUpdateWithoutHandoffLinksInput, {nullable:false})
    @Type(() => CspDeescalationRequestUpdateWithoutHandoffLinksInput)
    data!: CspDeescalationRequestUpdateWithoutHandoffLinksInput;
}
