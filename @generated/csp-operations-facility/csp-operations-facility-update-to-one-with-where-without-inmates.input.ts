import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityUpdateWithoutInmatesInput } from './csp-operations-facility-update-without-inmates.input';

@InputType()
export class CspOperationsFacilityUpdateToOneWithWhereWithoutInmatesInput {

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;

    @Field(() => CspOperationsFacilityUpdateWithoutInmatesInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutInmatesInput)
    data!: CspOperationsFacilityUpdateWithoutInmatesInput;
}
