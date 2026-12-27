import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspOperationsFacilityUpdateManyMutationInput } from './csp-operations-facility-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';

@ArgsType()
export class UpdateManyCspOperationsFacilityArgs {

    @Field(() => CspOperationsFacilityUpdateManyMutationInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateManyMutationInput)
    data!: CspOperationsFacilityUpdateManyMutationInput;

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;
}
