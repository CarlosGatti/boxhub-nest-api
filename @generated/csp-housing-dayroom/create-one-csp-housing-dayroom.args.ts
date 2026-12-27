import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingDayroomCreateInput } from './csp-housing-dayroom-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspHousingDayroomArgs {

    @Field(() => CspHousingDayroomCreateInput, {nullable:false})
    @Type(() => CspHousingDayroomCreateInput)
    data!: CspHousingDayroomCreateInput;
}
