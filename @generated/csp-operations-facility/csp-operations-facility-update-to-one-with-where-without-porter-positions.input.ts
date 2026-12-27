import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityUpdateWithoutPorterPositionsInput } from './csp-operations-facility-update-without-porter-positions.input';

@InputType()
export class CspOperationsFacilityUpdateToOneWithWhereWithoutPorterPositionsInput {

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;

    @Field(() => CspOperationsFacilityUpdateWithoutPorterPositionsInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutPorterPositionsInput)
    data!: CspOperationsFacilityUpdateWithoutPorterPositionsInput;
}
