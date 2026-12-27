import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterPositionUpdateManyMutationInput } from './csp-porter-position-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspPorterPositionWhereInput } from './csp-porter-position-where.input';

@ArgsType()
export class UpdateManyCspPorterPositionArgs {

    @Field(() => CspPorterPositionUpdateManyMutationInput, {nullable:false})
    @Type(() => CspPorterPositionUpdateManyMutationInput)
    data!: CspPorterPositionUpdateManyMutationInput;

    @Field(() => CspPorterPositionWhereInput, {nullable:true})
    @Type(() => CspPorterPositionWhereInput)
    where?: CspPorterPositionWhereInput;
}
