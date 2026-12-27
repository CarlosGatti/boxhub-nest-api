import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateInput } from './csp-operations-facility-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspOperationsFacilityArgs {

    @Field(() => CspOperationsFacilityCreateInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateInput)
    data!: CspOperationsFacilityCreateInput;
}
