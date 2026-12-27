import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDisplayProfileCreateManyInput } from './csp-display-profile-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspDisplayProfileArgs {

    @Field(() => [CspDisplayProfileCreateManyInput], {nullable:false})
    @Type(() => CspDisplayProfileCreateManyInput)
    data!: Array<CspDisplayProfileCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
