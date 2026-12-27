import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDisplaySessionUpdateManyMutationInput } from './csp-display-session-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspDisplaySessionWhereInput } from './csp-display-session-where.input';

@ArgsType()
export class UpdateManyCspDisplaySessionArgs {

    @Field(() => CspDisplaySessionUpdateManyMutationInput, {nullable:false})
    @Type(() => CspDisplaySessionUpdateManyMutationInput)
    data!: CspDisplaySessionUpdateManyMutationInput;

    @Field(() => CspDisplaySessionWhereInput, {nullable:true})
    @Type(() => CspDisplaySessionWhereInput)
    where?: CspDisplaySessionWhereInput;
}
