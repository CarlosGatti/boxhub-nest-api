import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterPositionCreateManyInput } from './csp-porter-position-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspPorterPositionArgs {

    @Field(() => [CspPorterPositionCreateManyInput], {nullable:false})
    @Type(() => CspPorterPositionCreateManyInput)
    data!: Array<CspPorterPositionCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
