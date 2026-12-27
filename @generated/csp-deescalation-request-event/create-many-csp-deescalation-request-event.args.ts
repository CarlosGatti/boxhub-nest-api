import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDeescalationRequestEventCreateManyInput } from './csp-deescalation-request-event-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspDeescalationRequestEventArgs {

    @Field(() => [CspDeescalationRequestEventCreateManyInput], {nullable:false})
    @Type(() => CspDeescalationRequestEventCreateManyInput)
    data!: Array<CspDeescalationRequestEventCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
