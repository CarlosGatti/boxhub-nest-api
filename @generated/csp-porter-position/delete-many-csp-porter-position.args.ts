import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterPositionWhereInput } from './csp-porter-position-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspPorterPositionArgs {

    @Field(() => CspPorterPositionWhereInput, {nullable:true})
    @Type(() => CspPorterPositionWhereInput)
    where?: CspPorterPositionWhereInput;
}
