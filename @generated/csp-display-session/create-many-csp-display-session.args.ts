import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDisplaySessionCreateManyInput } from './csp-display-session-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspDisplaySessionArgs {

    @Field(() => [CspDisplaySessionCreateManyInput], {nullable:false})
    @Type(() => CspDisplaySessionCreateManyInput)
    data!: Array<CspDisplaySessionCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
