import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspAdministrativeAreaCount {

    @Field(() => Int, {nullable:false})
    porterPositions?: number;
}
