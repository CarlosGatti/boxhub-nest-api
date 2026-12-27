import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingDayroomUpdateManyMutationInput } from './csp-housing-dayroom-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspHousingDayroomWhereInput } from './csp-housing-dayroom-where.input';

@ArgsType()
export class UpdateManyCspHousingDayroomArgs {

    @Field(() => CspHousingDayroomUpdateManyMutationInput, {nullable:false})
    @Type(() => CspHousingDayroomUpdateManyMutationInput)
    data!: CspHousingDayroomUpdateManyMutationInput;

    @Field(() => CspHousingDayroomWhereInput, {nullable:true})
    @Type(() => CspHousingDayroomWhereInput)
    where?: CspHousingDayroomWhereInput;
}
