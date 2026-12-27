import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDeescalationRequestCreateManyInput } from './csp-deescalation-request-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspDeescalationRequestArgs {

    @Field(() => [CspDeescalationRequestCreateManyInput], {nullable:false})
    @Type(() => CspDeescalationRequestCreateManyInput)
    data!: Array<CspDeescalationRequestCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
