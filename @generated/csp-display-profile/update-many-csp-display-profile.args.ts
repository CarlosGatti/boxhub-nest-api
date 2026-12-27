import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDisplayProfileUpdateManyMutationInput } from './csp-display-profile-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspDisplayProfileWhereInput } from './csp-display-profile-where.input';

@ArgsType()
export class UpdateManyCspDisplayProfileArgs {

    @Field(() => CspDisplayProfileUpdateManyMutationInput, {nullable:false})
    @Type(() => CspDisplayProfileUpdateManyMutationInput)
    data!: CspDisplayProfileUpdateManyMutationInput;

    @Field(() => CspDisplayProfileWhereInput, {nullable:true})
    @Type(() => CspDisplayProfileWhereInput)
    where?: CspDisplayProfileWhereInput;
}
