import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestUpdateWithoutHandoffLinksInput } from './csp-deescalation-request-update-without-handoff-links.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateWithoutHandoffLinksInput } from './csp-deescalation-request-create-without-handoff-links.input';
import { CspDeescalationRequestWhereInput } from './csp-deescalation-request-where.input';

@InputType()
export class CspDeescalationRequestUpsertWithoutHandoffLinksInput {

    @Field(() => CspDeescalationRequestUpdateWithoutHandoffLinksInput, {nullable:false})
    @Type(() => CspDeescalationRequestUpdateWithoutHandoffLinksInput)
    update!: CspDeescalationRequestUpdateWithoutHandoffLinksInput;

    @Field(() => CspDeescalationRequestCreateWithoutHandoffLinksInput, {nullable:false})
    @Type(() => CspDeescalationRequestCreateWithoutHandoffLinksInput)
    create!: CspDeescalationRequestCreateWithoutHandoffLinksInput;

    @Field(() => CspDeescalationRequestWhereInput, {nullable:true})
    @Type(() => CspDeescalationRequestWhereInput)
    where?: CspDeescalationRequestWhereInput;
}
