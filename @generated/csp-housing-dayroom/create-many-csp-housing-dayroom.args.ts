import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingDayroomCreateManyInput } from './csp-housing-dayroom-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspHousingDayroomArgs {

    @Field(() => [CspHousingDayroomCreateManyInput], {nullable:false})
    @Type(() => CspHousingDayroomCreateManyInput)
    data!: Array<CspHousingDayroomCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
